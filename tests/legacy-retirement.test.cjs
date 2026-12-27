// Verifies Option 1 retirement of legacy bundled papers/images and V2-only routing cutover.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');

test('legacy banks, legacy IMAGES folders, and legacy question-packs are removed while samples and frozen ID guard remain', () => {
  assert.equal(fs.existsSync(path.join(ROOT, 'subject_data')), false, 'subject_data/ must be removed');
  assert.equal(fs.existsSync(path.join(ROOT, 'content', 'question-packs')), false, 'content/question-packs/ must be removed');

  for (const dir of ['Fluid Dynamics', 'Fluid Mechanics', 'Material', 'Mechanics']) {
    assert.equal(fs.existsSync(path.join(ROOT, 'IMAGES', dir)), false, `IMAGES/${dir} must be removed`);
  }
  assert.equal(fs.existsSync(path.join(ROOT, 'IMAGES', '__samples')), true, 'IMAGES/__samples must be preserved');

  const guardPath = path.join(ROOT, 'supabase', 'functions', 'content-upload', 'bundled-ids.json');
  assert.equal(fs.existsSync(guardPath), true, 'bundled-ids.json frozen guard must remain intact');
  const guard = JSON.parse(fs.readFileSync(guardPath, 'utf8'));
  assert.equal(guard.version, 1);
  assert.equal(Object.keys(guard.ids).length, 840);
});

test('quiz_data.js has zero bundled counts and app_subject_loader resolves immediately without fetching subject_data', async () => {
  const appended = [];
  const ctx = {
    window: null,
    location: { protocol: 'http:' },
    localStorage: { getItem: () => null, setItem: () => {} },
    document: {
      createElement: tag => ({ tag }),
      head: { appendChild: node => appended.push(node) }
    }
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'quiz_data.js'), 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'app_subject_loader.js'), 'utf8'), ctx);

  for (const key of ['materials', 'mechanics', 'fluid', 'math']) {
    assert.equal(ctx.subjectTotalCount(key), 0, `${key} bundled total must be 0`);
    assert.equal(ctx.isSubjectLoaded(key), true, `${key} must be immediately loaded with 0 bundled questions`);
    await ctx.ensureSubjectData(key);
  }
  assert.equal(appended.length, 0, 'ensureSubjectData must never append script tags for retired subject_data/*.js');
});

test('quiz_app.js cuts over empty bundled modules to remote V2 routing while keeping synthetic subjects working', () => {
  const source = fs.readFileSync(path.join(ROOT, 'quiz_app.js'), 'utf8');
  const start = source.indexOf('function hasBundledSubjectQuestions(');
  const end = source.indexOf('function renderSubjectLoading()', start);
  assert.ok(start > 0 && end > start, 'Expected hasBundledSubjectQuestions and isRemoteModule in quiz_app.js');

  const ctx = {
    SUBJECTS: {
      math: { key: 'math', pastUnit: [], pastPaper: [], allTarget: [] },
      synthetic: { key: 'synthetic', pastUnit: [{ id: 'syn_1' }], pastPaper: [], allTarget: [] }
    },
    subjectTotalCount: key => (key === 'synthetic' ? 1 : 0),
    state: { currentSubject: 'math', curriculumRoute: { placementId: 'sem1_math' } }
  };
  vm.createContext(ctx);
  vm.runInContext(source.slice(start, end), ctx);

  assert.equal(ctx.hasBundledSubjectQuestions('math'), false);
  assert.equal(ctx.isRemoteModule(), true, 'Retired bundled module with placementId must route to V2 remote view');

  ctx.state.currentSubject = 'synthetic';
  assert.equal(ctx.hasBundledSubjectQuestions('synthetic'), true);
  assert.equal(ctx.isRemoteModule(), false, 'Populated synthetic subject stays on bundled path for tests');
});

test('MoraHomeModel.detail derives V2 published topics and coverage when SUBJECTS entry has zero legacy questions', () => {
  const ctx = {
    window: {
      MoraPublishedMenu: {
        index: entries => entries.flatMap(e => e.questionIndex.map(q => ({ ...q, versionId: e.versionId }))),
        progress: () => ({ q1: { completed: true, automatic: true, correct: true } }),
        unitGroups: (entries, authored) => (authored?.units || []).map(u => ({
          unitKey: u.unit_key,
          label: u.label,
          questionCount: 2
        }))
      }
    }
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'app_home_model.js'), 'utf8'), ctx);

  const emptyMathSubject = { key: 'math', units: { 1: 'Legacy unit name' }, pastUnit: [], pastPaper: [], allTarget: [] };
  const detail = ctx.window.MoraHomeModel.detail({
    key: 'math',
    subject: emptyMathSubject,
    learning: { homePerformance: { rows: [] }, recentAnswers: [] },
    entries: [{ versionId: 'v1', bucket: 'pastPaper', questionIndex: [{ id: 'q1', unit: 1 }, { id: 'q2', unit: 1 }] }],
    answers: [{ content_version_id: 'v1', question_id: 'q1', answered_at: '2026-12-27T00:00:00Z' }],
    authored: { units: [{ unit_key: 1, label: 'Number System & Inequalities' }], papers: [] },
    publishedComplete: true,
    historyComplete: true
  });

  assert.equal(detail.questionCount, 2);
  assert.equal(detail.coverage.attempted, 1);
  assert.equal(detail.coverage.total, 2);
  assert.equal(detail.coverage.percent, 50);
  assert.equal(detail.topics.length, 1);
  assert.equal(detail.topics[0].kind, 'published');
  assert.equal(detail.topics[0].label, 'Number System & Inequalities');
});
