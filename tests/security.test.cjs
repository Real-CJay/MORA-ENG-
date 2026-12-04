const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const auth = fs.readFileSync(path.join(root, 'auth.js'), 'utf8');
const app = fs.readFileSync(path.join(root, 'quiz_app.js'), 'utf8');
function section(source, start, end) {
  const a = source.indexOf(start), b = source.indexOf(end, a + start.length);
  assert.ok(a >= 0 && b > a, `Missing source boundaries: ${start}`);
  return source.slice(a, b);
}
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
test('all LaTeX delimiters preserve math but cannot restore raw HTML', () => {
  const ctx = { lpEscape: escape };
  vm.runInNewContext(section(app, 'function markdownToHTML(', 'function renderChatMessages('), ctx);
  for (const [left, right] of [['$', '$'], ['$$', '$$'], ['\\(', '\\)'], ['\\[', '\\]']]) {
    const html = ctx.markdownToHTML(`${left}<img src=x onerror=alert(1)>${right}`);
    assert.ok(!html.includes('<img'));
    assert.ok(html.includes('&lt;img'));
    assert.ok(ctx.markdownToHTML(`${left}x^2 + 1${right}`).includes(`${left}x^2 + 1${right}`));
  }
  assert.match(ctx.markdownToHTML('**hello**'), /<strong>hello<\/strong>/);
});
test('avatar styles cannot escape their attribute; valid colors are preserved', () => {
  const ctx = { lpEscape: escape, LEARNING_AVATARS: [], getDisplayName: () => 'U' };
  vm.runInNewContext(section(auth, 'function lpColor(', 'async function dbEnsureUserProfile('), ctx);
  const html = ctx.lpAvatar({ display_name: '<>', avatar_bg: 'red;" onpointerenter="sentinel', avatar_color: '#abcdef' });
  assert.ok(!html.includes('sentinel'));
  assert.ok(html.includes('color:#abcdef'));
  assert.ok(html.includes('&lt;&gt;'));
});
test('account names and admin identifiers are not interpolated into executable handlers', () => {
  assert.ok(!auth.includes('${getDisplayName()}'));
  assert.ok(!app.includes("onclick=\"adminConfirmResetHistory('${safeId}'"));
  assert.ok(!app.includes("onclick=\"adminDoResetHistory('${userId}'"));
  assert.ok(app.includes('${lpEscape(displayName)}'));
  assert.ok(app.includes('data-admin-reset-user="${safeId}"'));
});


test('flag retries and late profile completions stay with their original account',async()=>{
 let owner='A',generation=1,writes=[],release;
 const stored=new Map();
 const c={getUserId:()=>owner,isGuest:()=>false,navigator:{onLine:true},window:{addEventListener(){}},
 localStorage:{getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v),removeItem:k=>stored.delete(k)},
 _sb:{from:()=>({upsert:r=>{writes.push(r.user_id);return {};}}),auth:{updateUser:async()=>{throw Error('Wrong account metadata write');}}},
 dbRun:async(_,build)=>{await build();owner='B';generation++;return build();},
 dbUpdateUserProfile:()=>new Promise(r=>release=r),authUser:{id:'A'},renderApp(){},showAuthToast(){},alert(){}};
 Object.defineProperty(c,'authGeneration',{get:()=>generation});vm.createContext(c);
 vm.runInContext(section(auth,'const _flagsCache', '// ── Performance cache'),c);
 vm.runInContext(section(auth,'async function dbLoadFlags(', '// ── App Settings'),c);
 c.toggleFlag('synthetic','q');
 await assert.rejects(c.dbLoadFlags('synthetic'),/Flag owner changed/);
 assert.deepEqual(writes,['A']);
 assert.deepEqual(JSON.parse(stored.get('mora_flag_changes_v1_A:synthetic')),[['q',true]]);
 vm.runInContext(section(auth,'async function updateProfileSetting(', 'async function saveProfileSettings('),c);
 owner='A';const pending=c.updateProfileSetting({display_name:'Name A'});owner='B';generation++;c.authUser={id:'B'};release({});await pending;
 assert.equal(c.authUser.user_metadata,undefined);
});
test('failed reset retains visible progress and reports failure',async()=>{
 const c={getUserId:()=> 'A',authGeneration:1,isGuest:()=>false,dbRun:async()=>({error:Error('denied')}),
 subj:()=>({key:'synthetic',pastUnit:[{id:'q',unit:1}]}),answerHistory:{q:'a'},renderApp(){throw Error('Should not repaint success');},alert:()=>{c.notified=true;},window:{}};
 vm.createContext(c);vm.runInContext(section(auth,'async function dbResetAnswers(', 'async function dbLoadFlags('),c);
 vm.runInContext(section(app,'async function doResetProgress(', 'function examGoToPage('),c);
 await c.doResetProgress('unit','1','Synthetic');assert.equal(c.answerHistory.q,'a');assert.equal(c.notified,true);
});
test('stalled leaderboard reports timeout and can recover',async()=>{
 let timeout;const c={setTimeout:fn=>{timeout=fn;return 1;},clearTimeout(){},dbRun:()=>new Promise(()=>{})};vm.createContext(c);
 vm.runInContext(section(auth,'async function dbLoadLeaderboard(', 'async function renderLeaderboardsPage('),c);
 const read=c.dbLoadLeaderboard();timeout();assert.match((await read).error,/timed out/);
 c.dbRun=async()=>({data:[{id:'synthetic'}]});assert.equal((await c.dbLoadLeaderboard()).rows.length,1);
});


test('late flag UI completion does not repaint the next account',async()=>{
 let owner='A',release;const c={getUserId:()=>owner,authGeneration:1,window:{},toggleFlag:()=>new Promise(r=>release=r),document:{querySelectorAll(){throw Error('Stale repaint');}}};
 vm.createContext(c);vm.runInContext(section(app,'async function toggleFlagUI(', 'function startFlaggedQuiz('),c);
 const pending=c.toggleFlagUI('synthetic','q');owner='B';c.authGeneration++;release(true);await pending;
});
