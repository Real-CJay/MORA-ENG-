// Local-only SPA server for manual/browser tests. No backend writes or API proxy.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const port = Number(process.env.MORA_TEST_PORT || 4173);
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.woff':'font/woff','.ttf':'font/ttf'};
const modulePathFiles = new Map([
  ['/module-path-preview', 'index.html'],
  ['/module-path-preview/', 'index.html'],
  ['/module-path-preview/preview.css', 'preview.css'],
  ['/module-path-preview/preview.js', 'preview.js'],
  ['/module-path-preview/mascot.js', 'mascot.js'],
  ['/module-path-preview/mascot-lab', 'mascot-lab.html'],
  ['/module-path-preview/mascot-lab.js', 'mascot-lab.js'],
  ['/module-path-preview/mascot-controller.js', 'mascot-controller.js'],
  ['/module-path-preview/mascot-loop-data.js', 'mascot-loop-data.js'],
  ['/module-path-preview/mascot-lab.css', 'mascot-lab.css'],
  ['/module-path-preview/lottie-light.min.js', 'lottie-light.min.js'],
  ['/module-path-preview/motion.js', 'motion.js']
]);
for (const name of ['one-tap', 'almost-falling', 'short-celebration', 'big-celebration', 'wrong-answer', 'thinking', 'sleep-wake', 'one-tap-cute', 'almost-fall', 'fall', 'thinking-120', 'thinking-150', 'segments']) {
  modulePathFiles.set('/module-path-preview/assets/' + name + '.json', 'assets/' + name + '.json');
}
modulePathFiles.set('/module-path-preview/assets/mascot.svg', 'assets/mascot.svg');
http.createServer(async(req,res)=>{
  let pathname;
  try { pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname); } catch {res.writeHead(400).end();return;}
  // Explicit local-only harness; never included in production index.html.
  if (pathname === '/module-path-preview' || pathname.startsWith('/module-path-preview/')) {
    const file = modulePathFiles.get(pathname);
    if (!file || req.method !== 'GET' || !process.argv.includes('--module-path-preview')) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, {
      'Content-Type': mime[path.extname(file)],
      'Cache-Control': 'no-store',
      'Content-Security-Policy': "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src " + (pathname.includes('mascot-lab') ? "'self'" : "'none'") + "; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
    });
    fs.createReadStream(path.join(__dirname, 'module-path-preview', file)).pipe(res);
    return;
  }
  if (process.argv.includes('--content-upload') && await require('./content-upload-harness.cjs').handle(req,res,pathname)) return;
  if (process.argv.includes('--januda') && await require('./januda-harness.cjs').handle(req,res,pathname)) return;
  if (process.argv.includes('--published-menu') && pathname === '/published-menu-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(require('./published-menu-harness.cjs').html());
    return;
  }
  if (process.argv.includes('--curriculum-admin') && pathname === '/curriculum-admin-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(require('./curriculum-admin-harness.cjs').html());
    return;
  }
  if (process.argv.includes('--curriculum') && pathname === '/curriculum-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(require('./curriculum-harness.cjs').html());
    return;
  }
  if (process.argv.includes('--chat') && pathname === '/chat-controls-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(require('./chat-harness.cjs').html());
    return;
  }
  if (process.argv.includes('--home-chat') && pathname === '/home-chat-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(require('./home-chat-harness.cjs').html());
    return;
  }
  if (process.argv.includes('--samples') && pathname === '/sample-explorer-test') {
    res.writeHead(200, {'Content-Type':'text/html','Cache-Control':'no-store'}).end(`<!doctype html>
      <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Sample explorer test</title>
      <link rel="stylesheet" href="/quiz_style.css?v=85">
      <link rel="stylesheet" href="/vendor/katex/katex.min.css">
      <script src="/vendor/katex/katex.min.js"></script><script src="/vendor/katex/contrib/auto-render.min.js"></script>
      <script>let authGeneration=0; let sampleUser=null; let sampleAdmin=false;
      function getUserId(){return sampleUser;} function isAdmin(){return sampleAdmin;}
      function sampleAccount(id,admin){authGeneration++;sampleUser=id;sampleAdmin=admin;window.dispatchEvent(new Event('mora-auth-ready'));}</script>
      <script src="/js/question_runtime.js"></script><script src="/js/app_sample_explorer.js"></script>
      <script src="/js/app_admin_tabs.js"></script>
      <script>let sampleStatsCalls=0; let sampleStatsImpl=async()=>'<p>Synthetic statistics only</p>';
      function renderAdminStatistics(){sampleStatsCalls++;return sampleStatsImpl();}
      window.MoraContentStudio={open:({host})=>{host.textContent='Synthetic Content Studio';},close(){},canLeave:()=>true};
      function renderAdminSettings(){return '<h2>Synthetic settings only</h2>';}
      function sampleTabs(){sampleAccount('test-admin',true);document.getElementById('admin-test-host').innerHTML=MoraAdminTabs.render();MoraAdminTabs.mount();}</script>
      <h1>Local synthetic test harness</h1><button onclick="sampleAccount('test-admin',true);MoraSampleExplorer.open()">Open as test admin</button>
      <button onclick="sampleTabs()">Open admin tabs</button><div id="admin-test-host"></div>`);
    return;
  }
  if(req.method!=='GET'||/^\/(api|lib|tests|supabase|tools|docs|AI exports)(\/|$)/.test(pathname)||/\.sql$/i.test(pathname)){res.writeHead(404).end();return;}
  if(pathname==='/'||!path.extname(pathname))pathname='/index.html';
  const file=path.resolve(root,'.'+pathname);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404,{'Content-Type':'text/plain'}).end('Not found');return;}
  res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'});
  fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log(`Mora Quiz local test server: http://localhost:${port}`));
