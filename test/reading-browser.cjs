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
  for (let i = 0; i < 100; i++) { if (await evaluate(expression)) return; await sleep(100); }
  throw Error('Timed out waiting for ' + expression);
}
async function navigate(route) {
  await command('Page.navigate', {url:origin + route});
  await until(`location.pathname === ${JSON.stringify(new URL(route, origin).pathname)} && document.readyState === 'complete'`);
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
  db.prepare("INSERT INTO users (email, password_hash, email_verified_at) VALUES (?, ?, datetime('now'))")
    .run('browser-two@example.com', `scrypt$${salt}$${scryptSync(password,salt,64).toString('hex')}`);
  const bookId = db.prepare('SELECT id FROM books ORDER BY id LIMIT 1').get().id;
  const jemisinId = db.prepare("SELECT id FROM authors WHERE name = 'N.K. Jemisin'").get().id;
  const fifthSeasonId = db.prepare("SELECT id FROM books WHERE title = 'The Fifth Season' AND author_id = ?").get(jemisinId).id;
  const hundredKingdomsId = db.prepare("SELECT id FROM books WHERE title = 'The Hundred Thousand Kingdoms' AND author_id = ?").get(jemisinId).id;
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
  assert((await evaluate('document.querySelector("[data-checkpoint-list] a[href^=" + "\'/login?next=\'" + "]")?.getAttribute("href")')).includes('%2Freading'));
  for (const width of [360,390,768,1280,1920]) { await widthCheck(width); await capture(`reading-guest-${width}`); }
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("Log in")');
  console.log('Signed-out state: sign-in invitation shown');
  await navigate('/');
  await until('document.querySelector(".reader-feature-grid")?.textContent.includes("Reading checkpoints")');
  assert((await evaluate('document.querySelector(".reader-feature-grid").textContent')).includes('Recommendations for you'));
  assert.equal(await evaluate('document.querySelector("#feature-recommend-login").getAttribute("href")'), '/login?next=%2F%23app');
  assert.equal(await evaluate('!!document.querySelector(".rec-picks")'), false, 'private recommendation choices should not appear to visitors');
  for (const width of [360,390,768,1280,1920]) { await widthCheck(width); await capture(`home-guest-${width}`); }
  await until('document.querySelector("#reader-mascot")');
  await command('Page.bringToFront');
  await evaluate('document.querySelector("#reader-mascot").focus()');
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".reader-mascot-tip")).visibility'), 'visible');
  await evaluate('document.querySelector("#reader-mascot").click()');
  await until('document.querySelector(".reader-mascot-dialog")?.open && document.querySelector(".reader-mascot-frame")?.contentDocument?.querySelector("#companion-question")');
  await until('document.querySelector(".reader-mascot-frame")?.contentDocument?.activeElement?.id === "companion-question"');
  assert.equal(await evaluate('document.querySelector(".reader-mascot-frame").contentDocument.activeElement?.id'), 'companion-question', 'opening the owl should focus its question field');
  for (const width of [360,390,768,1280,1920]) {
    await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false});
    const modal = await evaluate('({page:document.documentElement.scrollWidth, panel:document.querySelector(".reader-mascot-dialog").getBoundingClientRect().width, inner:document.querySelector(".reader-mascot-frame").contentDocument.documentElement.scrollWidth, frame:document.querySelector(".reader-mascot-frame").contentWindow.innerWidth})');
    assert(modal.page <= width && modal.panel <= width && modal.inner <= modal.frame, `${width}px companion workspace overflow: ${JSON.stringify(modal)}`);
  }
  await evaluate(`(() => {const doc=document.querySelector('.reader-mascot-frame').contentDocument;doc.querySelector('#companion-question').value='Is Toni Morrison in Reader?';doc.querySelector('#companion-form').requestSubmit();})()`);
  await until('document.querySelector(".reader-mascot-frame")?.contentDocument?.querySelector("#companion-answer")?.textContent.includes("Reading Toni Morrison")');
  await command('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});
  await capture('companion-mascot-390');
  for (const width of [360,768,1920]) { await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false}); await capture(`companion-mascot-${width}`); }
  await command('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await capture('companion-mascot-1280');
  await evaluate('document.querySelector(".reader-mascot-frame").contentDocument.querySelector("#companion-question").focus()');
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Escape',code:'Escape',windowsVirtualKeyCode:27});
  await until('!document.querySelector(".reader-mascot-dialog")?.open && document.activeElement?.id === "reader-mascot"');
  console.log('Mascot: focus tooltip, modal question, Escape return and responsive layout passed');
  await navigate('/companion');
  await until('document.querySelector("#companion-question")');
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  await evaluate(`(() => {const input=document.querySelector('#companion-question');input.value='Is Toni Morrison in Reader?';document.querySelector('#companion-form').requestSubmit();})()`);
  await until('document.querySelector("#companion-answer")?.textContent.includes("Reading Toni Morrison")');
  assert.equal(await evaluate('document.querySelector("#companion-answer a[href=" + "\'/trails/toni-morrison\'" + "]")?.textContent'), 'Follow Reading Toni Morrison');
  await evaluate(`(() => {const input=document.querySelector('#companion-question');input.value='What is Roll?';input.focus();})()`);
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await until('document.querySelector("#companion-answer")?.textContent.includes("picks one saved book at random")');
  await evaluate(`(() => {document.querySelector('#companion-question').value='Where are my saved books?';document.querySelector('#companion-form').requestSubmit();})()`);
  await until('document.querySelector("#companion-answer")?.textContent.includes("Sign in to see your TBR")');
  assert.equal(await evaluate('document.querySelector("#companion-answer a[href^=" + "\'/login?next=\'" + "]")?.getAttribute("href")'), '/login?next=%2Fcompanion');
  await command('Network.enable');
  await command('Network.setBlockedURLs',{urls:[origin+'/api/companion/ask']});
  await evaluate(`(() => {document.querySelector('#companion-question').value='Is Toni Morrison in Reader?';document.querySelector('#companion-form').requestSubmit();})()`);
  await until('document.querySelector("#companion-status")?.textContent.includes("Please try again")');
  assert.equal(await evaluate('document.querySelector("#companion-form button[type=submit]").disabled'),false);
  await command('Network.setBlockedURLs',{urls:[]});
  await evaluate('document.querySelector("#companion-form").requestSubmit()');
  await until('document.querySelector("#companion-answer")?.textContent.includes("Reading Toni Morrison")');
  console.log('Public companion: catalogue, trail, private-data invitation and responsive layout passed');
  await navigate('/books');
  await until('document.querySelector("#book-grid")?.getAttribute("aria-busy") === "false"');
  for (const width of [360,390,768,1280,1920]) {
    await widthCheck(width);
    assert.equal(await evaluate('document.querySelector("#books-nav-link").getAttribute("aria-current")'), 'location', `${width}px Books route should mark Books as current`);
    assert.equal(await evaluate('document.querySelector("#home-nav-link").getAttribute("aria-current")'), null, `${width}px Books route should not mark Home as current`);
    await capture(`catalog-${width}`);
  }
  await evaluate('(() => { const input=document.querySelector("#book-search"); input.value="The Fifth Season"; input.dispatchEvent(new Event("input",{bubbles:true})); input.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true})); })()');
  await until('document.querySelector("#book-grid")?.textContent.includes("The Fifth Season") && document.querySelector("#book-grid")?.getAttribute("aria-busy") === "false"');
  assert((await evaluate('document.querySelector("#book-grid").textContent')).includes('The Fifth Season'));
  await evaluate('(() => { const input=document.querySelector("#book-search"); input.value=""; input.dispatchEvent(new Event("input",{bubbles:true})); input.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true})); })()');
  await until('document.querySelector("#book-grid")?.getAttribute("aria-busy") === "false"');
  await evaluate('(() => { for (const key of ["genres","region"]) { const option=document.querySelector(`#options-${key} input[data-filter]`); option.checked=true; option.dispatchEvent(new Event("change",{bubbles:true})); } })()');
  await until('document.querySelector("#selected-count-genres")?.textContent.includes("1") && document.querySelector("#selected-count-region")?.textContent.includes("1") && document.querySelector("#book-grid")?.getAttribute("aria-busy") === "false"');
  assert(await evaluate('!!document.querySelector("#book-grid .book-card, #book-grid .catalog-empty")'));
  await evaluate('document.querySelector("#clear-filters").click()');
  await until('!document.querySelector("#selected-count-genres")?.textContent && !document.querySelector("#selected-count-region")?.textContent');
  await navigate('/regions.html');
  await until('document.querySelector("#regions .region-card")');
  for (const width of [360,390,768,1280,1920]) { await widthCheck(width); await capture(`regions-${width}`); }
  await evaluate('(() => { const input=document.querySelector("#place-search"); input.value="North America"; input.dispatchEvent(new Event("input",{bubbles:true})); })()');
  await until('document.querySelector("#place-results")?.textContent.includes("North America")');
  await evaluate('document.querySelector("#place-results [data-place-region]").click()');
  await until('location.search.includes("region=") && !document.querySelector("#countries-section").classList.contains("hidden")');
  const regionUrl = await evaluate('location.pathname + location.search');
  await navigate(regionUrl);
  await until('!document.querySelector("#countries-section").classList.contains("hidden")');
  assert.equal(await evaluate('document.querySelector(".region-back").getAttribute("href")'), '/regions.html', 'All regions should clear the selected region on a direct URL');
  await evaluate('document.querySelector("[data-country-id]").click()');
  await until('location.search.includes("country=") && !document.querySelector("#authors-section").classList.contains("hidden")');
  await evaluate('document.querySelector("#back-to-countries").click()');
  await until('location.search.includes("region=") && !location.search.includes("country=") && document.readyState === "complete"');
  assert.equal(await evaluate('document.querySelector(".region-back").getAttribute("href")'), '/regions.html', 'All regions should still clear the region after returning from a country');
  await evaluate('document.querySelector(".region-back").click()');
  await until('location.pathname === "/regions.html" && !location.search');
  console.log('Catalogue search and region search, selection, and direct URL passed');
  await navigate(`/author.html?id=${jemisinId}`);
  await until('document.querySelector("#author-page")?.textContent.includes("The Fifth Season")');
  await until('document.querySelector("#reader-mascot")');
  await evaluate('document.querySelector("#reader-mascot").click()');
  await until('document.querySelector(".reader-mascot-frame")?.contentDocument?.querySelector("#companion-question")?.value.includes("N.K. Jemisin")');
  await evaluate('document.querySelector(".reader-mascot-close").click()');
  assert((await evaluate('document.querySelector("#author-page a[href^=" + "\'/companion?q=\'" + "]")?.getAttribute("href")')).includes('N.K.%20Jemisin'));
  assert((await evaluate('document.querySelector("#author-page").textContent')).includes('Books made by hand'));
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  const authorBookLink = await evaluate('document.querySelector("#author-books .book h3 a")?.getAttribute("href")');
  assert(authorBookLink?.startsWith('/book/'));
  await evaluate('document.querySelector("#author-books .book h3 a").focus()');
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await until('location.pathname.startsWith("/book/") && document.querySelector("#back-link")?.textContent.includes("Back to author")');
  await evaluate('document.querySelector("#back-link").click()');
  await until('location.pathname === "/author.html" && document.querySelector("#author-page")?.textContent.includes("The Fifth Season")');
  await navigate(`/book/${fifthSeasonId}`);
  await until('document.querySelector("#book-content") && !document.querySelector("#book-content").hidden');
  assert((await evaluate('document.querySelector("#book-content").textContent')).includes('Research behind the moving earth'));
  await navigate(`/book/${hundredKingdomsId}`);
  await until('document.querySelector("#book-content") && !document.querySelector("#book-content").hidden');
  assert((await evaluate('document.querySelector("#book-content").textContent')).includes('The title changed before publication'));
  await navigate('/author.html?id=99999999');
  await until('document.querySelector("#author-page")?.textContent.includes("Author not found")');
  assert.equal(await evaluate('document.querySelector("#retry-author")'), null);
  assert.equal(await evaluate('document.querySelector("#author-page a[href^=\'/authors.html\']")?.textContent'), 'Browse authors →');
  await navigate('/author.html?id=invalid');
  await until('document.querySelector("#author-page")?.textContent.includes("Author not found")');
  console.log('Author journey: direct link, keyboard book opening, back, responsive layout and invalid links passed');
  await navigate('/trails');
  await until('document.querySelectorAll(".trail-card").length === 4');
  assert.equal(await evaluate('document.querySelectorAll(".trail-card").length'),4);
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  await command('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});
  await capture('trails-index-390');
  await navigate('/trails/Bad');
  await until('document.querySelector("#trail-main")?.textContent.includes("Trail not found")');
  assert.equal(await evaluate('document.querySelectorAll(".trail-card").length'),0);
  await navigate('/trails/start-with-mystery');
  await until('document.querySelectorAll(".trail-step").length === 3 && document.querySelector("#trail-progress")?.textContent.includes("Log in")');
  for (const width of [360,390,768,1280,1920]) await widthCheck(width);
  await command('Emulation.setDeviceMetricsOverride',{width:390,height:900,deviceScaleFactor:1,mobile:false});
  await capture('trail-detail-390');
  for (const width of [360,768,1920]) { await command('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:false}); await capture(`trail-detail-${width}`); }
  await command('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
  await capture('trail-detail-1280');
  const firstTrailBook = await evaluate('document.querySelector(".trail-step [data-trail-open]").getAttribute("href")');
  await command('Page.navigate',{url:origin+firstTrailBook});
  await until('location.pathname.startsWith("/book/") && document.querySelector("#book-trail-context") && !document.querySelector("#book-trail-context").hidden');
  assert((await evaluate('document.querySelector("#book-trail-context").textContent')).includes('Next:'));
  await evaluate('document.querySelector("#book-trail-context nav a:last-child").click()');
  await until('location.pathname.startsWith("/book/") && document.querySelector("#book-trail-context")?.textContent.includes("Stop 2 of 3")');
  await evaluate('document.querySelector("#book-trail-context nav a").click()');
  await until('location.pathname === "/trails/start-with-mystery" && document.querySelectorAll(".trail-step").length === 3');
  console.log('Public trails: four routes, responsive layout, book-to-book and return context passed');
  await navigate('/tbr');
  await until('document.querySelector("[data-tbr-list]")?.textContent.includes("Log in")');
  assert((await evaluate('document.querySelector("[data-tbr-list] a[href^=" + "\'/login?next=\'" + "]")?.getAttribute("href")')).includes('%2Ftbr'));
  await navigate('/reading');
  await until("document.querySelector('[data-checkpoint-list] a')?.href.includes('/login?next=')");
  await evaluate("document.querySelector('[data-checkpoint-list] a').focus()");
  await command('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',text:'\r',windowsVirtualKeyCode:13});
  await command('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  await until('location.pathname === "/login" && document.querySelector("#login-view") && !document.querySelector("#login-view").hidden && typeof document.querySelector("#login").onsubmit === "function"');
  await evaluate(`(() => {document.querySelector('#login-email').value='browser@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login button').focus();})()`);
  await evaluate("document.querySelector('#login').requestSubmit()");
  await until('location.pathname === "/reading" && document.querySelector("[data-checkpoint-list]")?.textContent.includes("No current books")');
  console.log('Sign-in return: Reading invitation → login → Reading');
  await navigate('/');
  await until('document.querySelector("#feature-recommend-login")?.textContent.includes("See your picks")');
  assert(await evaluate('document.querySelector("#feature-recommend-signup").hidden'));
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book] form")');
  await until('document.querySelector("#reader-mascot")');
  await evaluate('document.querySelector("#reader-mascot").click()');
  await until(`document.querySelector(".reader-mascot-frame")?.contentDocument?.querySelector("#companion-context")?.textContent.includes(${JSON.stringify(String(bookId))}) || document.querySelector(".reader-mascot-frame")?.getAttribute("src")?.includes("book=${bookId}")`);
  assert((await evaluate('document.querySelector(".reader-mascot-frame").getAttribute("src")')).includes(`book=${bookId}`));
  await evaluate('document.querySelector(".reader-mascot-close").click()');
  assert.equal(await evaluate('document.querySelector("a[href^=" + "\'/companion?book=\'" + "]")?.getAttribute("href")'), `/companion?book=${bookId}`);
  assert((await evaluate('document.querySelector("[data-checkpoint-book]").textContent')).includes('Start this book'));
  await until('document.querySelector("[data-tbr-book]")?.textContent.includes("Add to TBR")');
  await evaluate('document.querySelector("[data-tbr-book]").click()');
  await until('document.querySelector("[data-tbr-book]")?.textContent.includes("Remove from TBR")');
  await navigate('/tbr');
  await until('document.querySelector(".tbr-item")');
  await navigate('/companion');
  await evaluate(`(() => {document.querySelector('#companion-question').value='Where are my saved books?';document.querySelector('#companion-form').requestSubmit();})()`);
  await until('document.querySelector("#companion-answer")?.textContent.includes("most recently saved")');
  assert((await evaluate('document.querySelector("#companion-answer").textContent')).includes('Open your TBR'));
  await navigate('/tbr');
  await until('document.querySelector(".tbr-item")');
  await evaluate('document.querySelector(".tbr-roll").click()');
  await until('document.querySelector(".tbr-result")');
  assert((await evaluate('document.querySelector(".tbr-result").textContent')).includes('It stays on your TBR'));
  await evaluate('document.querySelector(".tbr-item [data-tbr-book]").click()');
  await until('document.querySelector("[data-tbr-list]")?.textContent.includes("No books saved yet")');
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book] form")');
  console.log('TBR journey: save → Roll → remove passed');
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
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-tbr-book]")?.textContent.includes("Add to TBR")');
  await evaluate('document.querySelector("[data-tbr-book]").click()');
  await until('document.querySelector("[data-tbr-book]")?.textContent.includes("Remove from TBR")');
  server.kill();
  await once(server, 'exit');
  server = spawn(process.execPath, ['server.js'], {cwd:path.join(__dirname,'..'), env:{
    PATH:process.env.PATH, NODE_ENV:'test', HOST:'127.0.0.1', PORT:'40973', APP_URL:origin,
    READER_DB_PATH:dbPath, SESSION_SECRET:'isolated browser check secret, never use in production',
    SMTP_USER:'',SMTP_PASS:'',GOOGLE_CLIENT_ID:'',GOOGLE_CLIENT_SECRET:'',TRUST_PROXY:'',
    TWILIO_ACCOUNT_SID:'',TWILIO_AUTH_TOKEN:'',TWILIO_VERIFY_SERVICE_SID:''}});
  let restartOutput = '';
  server.stdout.on('data', chunk => { restartOutput += chunk; });
  server.stderr.on('data', chunk => { restartOutput += chunk; });
  for (let i = 0; i < 200 && !restartOutput.includes('Server running'); i++) await sleep(100);
  assert(restartOutput.includes('Server running'), restartOutput);
  await navigate('/tbr');
  await until('document.querySelector(".tbr-item")');
  await navigate('/reading');
  await until('document.querySelector(".reading-list")?.textContent.includes("Page 42")');
  console.log('Restart persistence: signed-in TBR and reading checkpoint passed');
  await navigate('/trails/start-with-mystery');
  await until('document.querySelector("#trail-progress")?.textContent.includes("1 of 3 trail books")');
  assert((await evaluate('document.querySelector("[data-trail-status]")?.textContent')).includes('No checkpoint'));
  assert((await evaluate('document.querySelector("#trail-progress").textContent')).includes('not books completed'));
  await evaluate(`(() => {
    window.__trailFetch = window.fetch;
    window.fetch = (input, options) => String(input) === '/api/reading'
      ? Promise.resolve(new Response(JSON.stringify({error:'You must be logged in.'}), {status:401,headers:{'Content-Type':'application/json'}}))
      : window.__trailFetch(input, options);
    document.dispatchEvent(new Event('visibilitychange'));
  })()`);
  await until('document.querySelector("#trail-progress a[href^=\'/login?next=\']")');
  assert((await evaluate('document.querySelector("#trail-progress a[href^=\'/login?next=\']").getAttribute("href")')).includes('%2Ftrails%2Fstart-with-mystery'));
  assert.equal(await evaluate('document.querySelector(".nav-actions a:first-child")?.textContent'), 'Log in');
  await evaluate('window.fetch = window.__trailFetch; document.dispatchEvent(new Event("visibilitychange"))');
  await until('document.querySelector("#trail-progress")?.textContent.includes("1 of 3 trail books")');
  await command('Network.enable');
  await command('Network.setBlockedURLs',{urls:[origin+'/api/reading']});
  await evaluate('document.dispatchEvent(new Event("visibilitychange"))');
  await until('document.querySelector("#trail-progress")?.textContent.includes("Could not check your reading progress")');
  assert.equal(await evaluate('document.querySelectorAll(".trail-step").length'),3);
  await command('Network.setBlockedURLs',{urls:[]});
  await evaluate('document.querySelector("#trail-progress button").click()');
  await until('document.querySelector("#trail-progress")?.textContent.includes("1 of 3 trail books")');
  await navigate('/reading');
  await until('document.querySelector(".reading-list")');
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
  await until('document.querySelector(".rec-picks button") && document.querySelector("#rec-mood") && document.querySelector("#rec-effort")');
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
  await until(`document.querySelector(".rec-picks button[aria-pressed=true]") && document.querySelector(".rec-picks button[aria-pressed=true]").dataset.pick !== ${JSON.stringify(beforeSkip)}`);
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
  assert.equal(await evaluate('fetch("/api/logout",{method:"POST"}).then(response=>response.status)'),200);
  await evaluate('loadRecommendation()');
  await until('location.pathname === "/login" && document.querySelector("#auth-message")?.textContent.includes("session ended")');
  assert(await evaluate('document.querySelector("#logout").classList.contains("hidden")'));
  assert(await evaluate('!document.querySelector("#login-view").hidden'));
  await evaluate(`(() => {document.querySelector('#login-email').value='browser@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login').requestSubmit();})()`);
  await until('location.pathname === "/" && document.querySelector(".rec-picks button")');
  assert.equal(await evaluate('location.hash'), '#app');
  await navigate(`/book/${bookId}`);
  await until('document.querySelector("[data-checkpoint-book] form")');
  await evaluate(`(() => {const f=document.querySelector('[data-checkpoint-book] form');f.elements.positionType.value='chapter';f.elements.positionType.dispatchEvent(new Event('change'));f.elements.positionValue.value='Chapter 7';f.elements.edition.value='My copy';})()`);
  assert.equal(await evaluate('fetch("/api/logout",{method:"POST"}).then(response=>response.status)'),200);
  await evaluate('document.querySelector("[data-checkpoint-book] form").requestSubmit()');
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("review and save your draft") && document.querySelector(".site-nav .nav-actions a")?.textContent === "Log in"');
  assert.equal(await evaluate('!!document.querySelector("[data-checkpoint-book] form")'), false);
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book]").textContent.includes("Chapter 7")'),false);
  assert((await evaluate('document.querySelector("[data-checkpoint-book] a").getAttribute("href")')).includes(encodeURIComponent(`/book/${bookId}`)));
  await evaluate('document.querySelector("[data-checkpoint-book] a").click()');
  await until('location.pathname === "/login" && document.querySelector("#login-view") && !document.querySelector("#login-view").hidden && typeof document.querySelector("#login").onsubmit === "function"');
  await evaluate(`(() => {document.querySelector('#login-email').value='browser@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login').requestSubmit();})()`);
  await until('location.pathname.startsWith("/book/") && document.querySelector(".checkpoint-status")?.textContent.includes("unsaved place was restored")');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value'),'Chapter 7');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.edition.value'),'My copy');
  assert.equal(await evaluate(`fetch('/api/reading/${bookId}').then(r=>r.json()).then(data=>data.checkpoint)`),null,'restored draft must not be saved automatically');
  await evaluate('(() => {const input=document.querySelector("[data-checkpoint-book] form").elements.positionValue; input.value="Chapter 7 revised"; input.dispatchEvent(new Event("input",{bubbles:true}));})()');
  await navigate('/reading');
  await navigate(`/book/${bookId}`);
  await until('document.querySelector(".checkpoint-status")?.textContent.includes("unsaved place was restored")');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value'),'Chapter 7 revised');
  await evaluate('document.querySelector("[data-checkpoint-book] form").requestSubmit()');
  await until('document.querySelector(".checkpoint-status")?.textContent.includes("Checkpoint saved")');
  assert.equal(await evaluate(`fetch('/api/reading/${bookId}').then(r=>r.json()).then(data=>data.checkpoint.positionValue)`),'Chapter 7 revised');
  assert.equal(await evaluate(`sessionStorage.getItem('reader_checkpoint_draft_${bookId}')`),null);
  await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value="Chapter 8"');
  assert.equal(await evaluate('fetch("/api/logout",{method:"POST"}).then(response=>response.status)'),200);
  await evaluate('document.querySelector("[data-checkpoint-book] form").requestSubmit()');
  await until('document.querySelector("[data-checkpoint-book]")?.textContent.includes("review and save your draft")');
  await evaluate('document.querySelector("[data-checkpoint-book] a").click()');
  await until('location.pathname === "/login" && document.querySelector("#login-view") && !document.querySelector("#login-view").hidden && typeof document.querySelector("#login").onsubmit === "function"');
  await evaluate(`(() => {document.querySelector('#login-email').value='browser-two@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login').requestSubmit();})()`);
  try { await until('location.pathname.startsWith("/book/") && document.querySelector("[data-checkpoint-book] form")'); }
  catch (error) { throw Error(error.message + ': ' + JSON.stringify(await evaluate('({path:location.pathname, auth:document.querySelector("#auth-message")?.textContent, checkpoint:document.querySelector("[data-checkpoint-book]")?.textContent, next:sessionStorage.getItem("reader_return_to")})'))); }
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.positionValue.value'),'');
  assert.equal(await evaluate('document.querySelector("[data-checkpoint-book] form").elements.edition.value'),'');
  assert.equal(await evaluate('document.querySelector(".checkpoint-status")?.textContent.includes("unsaved place")'),false);
  assert.equal(await evaluate(`fetch('/api/reading/${bookId}').then(r=>r.json()).then(data=>data.checkpoint)`),null);
  console.log('Expired checkpoint draft: same-account restore, review and save; other-account isolation passed');
  assert.equal(await evaluate('fetch("/api/logout",{method:"POST"}).then(response=>response.status)'),200);
  await navigate('/trails/start-with-mystery');
  await until('document.querySelector("#trail-progress")?.textContent.includes("Log in")');
  await evaluate('document.querySelector("#trail-progress a").click()');
  await until('location.pathname === "/login" && document.querySelector("#login-view") && !document.querySelector("#login-view").hidden && typeof document.querySelector("#login").onsubmit === "function"');
  await evaluate(`(() => {document.querySelector('#login-email').value='browser-two@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login').requestSubmit();})()`);
  await until('location.pathname === "/trails/start-with-mystery" && document.querySelector("#trail-progress")?.textContent.includes("0 of 3 trail books")');
  await evaluate('document.querySelector(".trail-step [data-trail-open]").click()');
  await until('location.pathname.startsWith("/book/") && document.querySelector("#book-trail-context")?.textContent.includes("Stop 1 of 3") && document.querySelector("[data-checkpoint-book] form")');
  await evaluate('document.querySelector("[data-checkpoint-book] form").requestSubmit()');
  await until('document.querySelector(".checkpoint-status")?.textContent.includes("Checkpoint saved")');
  await evaluate('document.querySelector("#book-trail-context nav a").click()');
  await until('location.pathname === "/trails/start-with-mystery" && document.querySelector("#trail-progress")?.textContent.includes("1 of 3 trail books")');
  assert((await evaluate('document.querySelector("[data-trail-status]").textContent')).includes('In progress'));
  assert.equal(await evaluate('fetch("/api/logout",{method:"POST"}).then(response=>response.status)'),200);
  await evaluate('document.dispatchEvent(new Event("visibilitychange"))');
  await until('document.querySelector("#trail-progress")?.textContent.includes("Log in")');
  assert.equal(await evaluate('document.querySelector(".trail-steps").textContent.includes("In progress")'),false);
  console.log('Trail journey: discover → sign in → start book → return to checkpoint progress passed');
  console.log('Recommendation journey: cold start → interests → today filters → skip → not now/undo → dislike passed');
  await navigate('/login');
  await evaluate(`(() => {document.querySelector('#login-email').value='browser@example.com';document.querySelector('#login-password').value=${JSON.stringify(password)};document.querySelector('#login').requestSubmit();})()`);
  await until('location.pathname === "/" && document.querySelector(".rec-picks button")');
  const exhaustedDb = new DatabaseSync(dbPath);
  exhaustedDb.exec('PRAGMA busy_timeout = 5000');
  const exhaustedUserId = exhaustedDb.prepare('SELECT id FROM users WHERE email=?').get('browser@example.com').id;
  exhaustedDb.prepare('INSERT OR IGNORE INTO feedback (user_id,book_id,rating) SELECT ?,id,1 FROM books').run(exhaustedUserId);
  exhaustedDb.close();
  await evaluate('loadRecommendation()');
  await until('document.querySelector("#recommendation")?.textContent.includes("rated every book")');
  assert.equal(await evaluate('!!document.querySelector("#reset-recommendation")'),false,'fresh set cannot help when all books are rated');
  assert(await evaluate('!!document.querySelector("#recommendation a[href=\'/books\']")'));
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
  socket?.close(); chrome?.kill(); server?.kill(); await sleep(200);
  try { rmSync(dir,{recursive:true,force:true}); } catch {}
});
