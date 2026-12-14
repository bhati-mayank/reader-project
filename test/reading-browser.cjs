// Optional local Chrome smoke check: node test/reading-browser.cjs
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const { once } = require('node:events');
const { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { scryptSync } = require('node:crypto');

const chromePath = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
if (!existsSync(chromePath)) { console.error('Set CHROME_PATH to a local Chrome executable.'); process.exit(1); }
const dir = mkdtempSync(path.join(tmpdir(), 'reader-browser-'));
const dbPath = path.join(dir, 'reader.db');
const origin = 'http://127.0.0.1:40973';
let server, chrome, socket, nextId = 0;
const pending = new Map();
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
async function command(method, params = {}) {
  const id = ++nextId;
  return new Promise((resolve, reject) => { pending.set(id, {resolve,reject}); socket.send(JSON.stringify({id,method,params})); });
}
async function evaluate(expression) {
  const result = await command('Runtime.evaluate', {expression, awaitPromise:true, returnByValue:true});
  if (result.exceptionDetails) throw Error(result.exceptionDetails.text);
  return result.result?.value;
}
async function until(expression) {
  for (let i = 0; i < 50; i++) { if (await evaluate(expression)) return; await sleep(100); }
  throw Error('Timed out waiting for ' + expression);
}
async function navigate(route) {
  await command('Page.navigate', {url:origin + route});
  await until(`location.pathname === ${JSON.stringify(route.split('#')[0])} && document.readyState === 'complete'`);
}
async function widthCheck(width) {
  await command('Emulation.setDeviceMetricsOverride', {width,height:900,deviceScaleFactor:1,mobile:false});
  const dimensions = await evaluate('({width:innerWidth, scroll:document.documentElement.scrollWidth, card:!!document.querySelector(".checkpoint-card form"), list:!!document.querySelector(".reading-list")})');
  assert.equal(dimensions.width, width);
  assert(dimensions.scroll <= width, `${width}px horizontal overflow: ${JSON.stringify(dimensions)}`);
  console.log(`Width ${width}: no horizontal overflow`);
}
async function capture(name) {
  if (!process.env.READING_SCREENSHOT_DIR) return;
  const result = await command('Page.captureScreenshot', {format:'png', captureBeyondViewport:false});
  writeFileSync(path.join(process.env.READING_SCREENSHOT_DIR, name + '.png'), Buffer.from(result.data,'base64'));
}
async function main() {
  server = spawn(process.execPath, ['server.js'], {cwd:path.join(__dirname,'..'), env:{
    PATH:process.env.PATH, NODE_ENV:'test', HOST:'127.0.0.1', PORT:'40973', APP_URL:origin,
    READER_DB_PATH:dbPath, SESSION_SECRET:'isolated browser check secret, never use in production',
    SMTP_USER:'',SMTP_PASS:'',GOOGLE_CLIENT_ID:'',GOOGLE_CLIENT_SECRET:'',TRUST_PROXY:'',
    TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:''}});
  let output = '';
  server.stdout.on('data', chunk => { output += chunk; });
  server.stderr.on('data', chunk => { output += chunk; });
  for (let i = 0; i < 200 && !output.includes('Server running'); i++) await sleep(100);
  assert(output.includes('Server running'), output);
  assert.equal(await fetch(origin + '/api/me').then(r => r.status), 200);
  const db = new DatabaseSync(dbPath);
  const salt = 'browser-fixture-salt', password = 'browser fixture password';
  db.prepare("INSERT INTO users (email, password_hash, email_verified_at) VALUES (?, ?, datetime('now'))")
    .run('browser@example.com', `scrypt$${salt}$${scryptSync(password,salt,64).toString('hex')}`);
  const bookId = db.prepare('SELECT id FROM books ORDER BY id LIMIT 1').get().id;
  db.close();
  chrome = spawn(chromePath, ['--headless=new','--disable-gpu','--no-sandbox','--no-first-run','--disable-extensions',
    '--remote-debugging-port=0',`--user-data-dir=${path.join(dir,'chrome')}`,'about:blank'], {stdio:'ignore'});
  const portFile = path.join(dir,'chrome','DevToolsActivePort');
  for (let i = 0; i < 100 && !existsSync(portFile); i++) await sleep(100);
  assert(existsSync(portFile), 'Chrome debugging port did not start');
  const port = readFileSync(portFile,'utf8').split('\n')[0];
  const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await new Promise((resolve,reject) => { socket.addEventListener('open',resolve,{once:true}); socket.addEventListener('error',reject,{once:true}); });
  socket.addEventListener('message', event => { const message = JSON.parse(event.data); if (!message.id) return;
    const task = pending.get(message.id); if (!task) return; pending.delete(message.id);
    message.error ? task.reject(Error(message.error.message)) : task.resolve(message.result); });
  await command('Page.enable'); await command('Runtime.enable');
  await command('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  assert.equal(await evaluate('matchMedia("(prefers-reduced-motion: reduce)").matches'), true);
  await navigate('/reading');
  await until('document.querySelector("[data-checkpoint-list]")?.textContent.includes("Log in")');
  assert((await evaluate('document.querySelector("[data-checkpoint-list]").textContent')).includes('Log in'));
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("Log in")');
  console.log('Signed-out state: sign-in invitation shown');
  const login = await evaluate(`fetch('/api/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:'browser@example.com',password:${JSON.stringify(password)}})}).then(r=>r.status)`);
  assert.equal(login, 200);
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book] form")');
  assert((await evaluate('document.querySelector("[data-checkpoint-book]").textContent')).includes('Start this book'));
  await widthCheck(390); await widthCheck(1280);
  await evaluate('document.querySelector("#reading-checkpoint").scrollIntoView({behavior:"instant"})');
  await capture('book-1280');
  // Submit with the keyboard through the browser's default form action.
  await evaluate('document.querySelector("[data-checkpoint-book] button[type=submit]").focus()');
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("Checkpoint saved")');
  assert((await evaluate('document.querySelector("[data-checkpoint-book]").textContent')).includes('No position saved yet'));
  await evaluate(`(() => {const f=document.querySelector('[data-checkpoint-book] form'); f.elements.positionType.value='page'; f.elements.positionType.dispatchEvent(new Event('change')); f.elements.positionValue.value='42'; f.elements.edition.value='My paperback'; f.requestSubmit();})()`);
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("Page 42")');
  await navigate('/reading');
  await until('document.querySelector(".reading-list")');
  assert((await evaluate('document.querySelector(".reading-list").textContent')).includes('Page 42'));
  await widthCheck(360); await widthCheck(390); await widthCheck(768); await widthCheck(1280); await widthCheck(1920);
  await command('Emulation.setDeviceMetricsOverride', {width:390,height:900,deviceScaleFactor:1,mobile:false});
  await capture('reading-390');
  await navigate(`/book/${bookId}#reading-checkpoint`);
  await until('document.querySelector("[data-checkpoint-book] form")');
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  await command('Emulation.setDeviceMetricsOverride', {width:390,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector("#reading-checkpoint").scrollIntoView({behavior:"instant"})');
  await capture('book-390');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value'), '42');
  assert(await evaluate('(() => {const card=document.querySelector("#reading-checkpoint").getBoundingClientRect(); const nav=document.querySelector(".site-nav").getBoundingClientRect(); return card.top >= nav.bottom - 2 && card.top < innerHeight;})()'), 'Resume link did not bring the checkpoint below the navigation');
  await command('Network.enable');
  await command('Network.setBlockedURLs', {urls:[origin + '/api/reading/*']});
  await evaluate(`(() => {const f=document.querySelector('[data-checkpoint-book] form'); f.elements.positionValue.value='43'; f.requestSubmit();})()`);
  await until('document.querySelector(".checkpoint-status")?.textContent.includes("Your edits are still here")');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value'), '43');
  await command('Network.setBlockedURLs', {urls:[]});
  await evaluate(`(() => {const f=document.querySelector('[data-checkpoint-book] form'); f.elements.positionType.value='section'; f.elements.positionType.dispatchEvent(new Event('change')); f.elements.positionValue.value='Part II'; f.requestSubmit();})()`);
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("Section Part II")');
  await evaluate('document.querySelector("[data-clear-checkpoint]").click()');
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("removed from Currently reading")');
  await navigate('/reading');
  await until('document.querySelector("[data-checkpoint-list]")?.textContent.includes("No current books yet")');
  console.log('Journey: start → save → leave → return → resume → edit → clear passed');

  await navigate('/');
  await until('document.querySelector("#start-without-prefs") && !document.querySelector("#app").classList.contains("hidden")');
  await evaluate('document.querySelector("#start-without-prefs").click()');
  await until('document.querySelector(".rec-picks button")');
  assert((await evaluate('document.querySelector(".rec-explanation").textContent')).includes('starting point'));
  await evaluate('document.querySelector("#edit-interests").click()');
  await until('document.querySelector(".step.active")?.dataset.step === "1"');
  await evaluate('document.querySelector("#genres .choice").click(); document.querySelector("#next1").click(); document.querySelector("#next2").click(); document.querySelector("#finish").click()');
  await until('document.querySelector(".rec-picks button")');
  const moodValue = await evaluate('document.querySelector("#rec-mood")?.options[1]?.value');
  if (moodValue) {
    await evaluate(`(() => {const s=document.querySelector('#rec-mood');s.value=${JSON.stringify(moodValue)};s.dispatchEvent(new Event('change'));})()`);
    await until(`document.querySelector("#rec-mood")?.value === ${JSON.stringify(moodValue)}`);
  }
  await evaluate('(() => {const s=document.querySelector("#rec-effort");s.value="challenging";s.dispatchEvent(new Event("change"));})()');
  await until('document.querySelector("#rec-effort")?.value === "challenging" && document.querySelector(".rec-picks button")');
  await evaluate('(() => {const s=document.querySelector("#rec-effort");s.value="any";s.dispatchEvent(new Event("change"));})()');
  await until('document.querySelector("#rec-effort")?.value === "any" && document.querySelector(".rec-picks button")');
  const pickCount = await evaluate('document.querySelectorAll(".rec-picks button").length');
  if (pickCount > 1) {
    await evaluate('document.querySelectorAll(".rec-picks button")[1].focus()');
    await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
    await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
    await until('document.querySelectorAll(".rec-picks button")[1]?.getAttribute("aria-pressed") === "true"');
  }
  await command('Network.enable');
  await command('Network.setBlockedURLs',{urls:[origin+'/api/recommendation*']});
  await evaluate('loadRecommendation()');
  await until('document.querySelector("#retry-recommendation")');
  await command('Network.setBlockedURLs',{urls:[]});
  await evaluate('document.querySelector("#retry-recommendation").click()');
  await until('document.querySelector(".rec-picks button")');
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  await command('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector("#app").scrollIntoView({behavior:"instant"})');
  await capture('recommendation-1280');
  await command('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});
  await evaluate('document.querySelector("#app").scrollIntoView({behavior:"instant"})');
  await capture('recommendation-390');
  const beforeSkip = await evaluate('document.querySelector(".rec-picks button[aria-pressed=true]").dataset.pick');
  await evaluate('document.querySelector("#skip").click()');
  await until(`document.querySelector(".rec-picks button[aria-pressed=true]")?.dataset.pick !== ${JSON.stringify(beforeSkip)}`);
  const beforeDeferral = await evaluate('document.querySelector(".rec-picks button[aria-pressed=true]").dataset.pick');
  await evaluate('document.querySelector("#not-now").click()');
  await until('document.querySelector("#undo-not-now")');
  await until('document.querySelector("#not-now-list [data-restore-book]")');
  assert.notEqual(await evaluate('document.querySelector(".rec-picks button[aria-pressed=true]").dataset.pick'),beforeDeferral);
  await evaluate('document.querySelector("#undo-not-now").click()');
  await until('!document.querySelector("#undo-not-now") && document.querySelector(".rec-picks button")');
  await evaluate('document.querySelector("#not-now").click()');
  await until('document.querySelector("#not-now-list [data-restore-book]")');
  await evaluate('document.querySelector("#not-now-list [data-restore-book]").click()');
  await until('!document.querySelector("#not-now-list [data-restore-book]") && document.querySelector(".rec-picks button")');
  await evaluate('document.querySelector("#dislike").click()');
  await until('document.querySelector("#send-feedback")');
  await evaluate('document.querySelector("#send-feedback").click()');
  await until('document.querySelector(".rec-picks button")');
  await evaluate('document.querySelector(".rec-explore").click()');
  await until('location.pathname.startsWith("/book/")');
  const history = await command('Page.getNavigationHistory');
  await command('Page.navigateToHistoryEntry',{entryId:history.entries[history.currentIndex-1].id});
  await until('location.pathname === "/" && document.querySelector(".rec-picks button")');
  await command('Page.reload',{ignoreCache:true});
  await until('document.querySelector(".rec-picks button")');
  assert.equal(await evaluate('document.querySelector("#rec-mood").value'),'','today\'s mood resets after refresh');
  assert(await evaluate('!!document.querySelector("#genres .choice.selected")'),'saved interests reappear after refresh');
  console.log('Recommendation journey: cold start → interests → today filters → skip → not now/undo → dislike passed');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
  socket?.close(); chrome?.kill(); server?.kill(); await sleep(200);
  try { rmSync(dir,{recursive:true,force:true}); } catch {}
});
