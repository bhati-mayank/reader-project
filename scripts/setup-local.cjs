const fs = require('node:fs');
const path = require('node:path');
const { randomBytes } = require('node:crypto');

const root = path.join(__dirname, '..');
const target = path.join(root, '.env');
if (fs.existsSync(target)) {
  console.log('Existing .env preserved. For local verification links, use DEV_AUTH_LINKS=true, HOST=localhost, and APP_URL=http://localhost:3000.');
} else {
  const template = fs.readFileSync(path.join(root, '.env.example'), 'utf8')
    .replace(/^DEV_AUTH_LINKS=.*$/m, 'DEV_AUTH_LINKS=true')
    .replace(/^SESSION_SECRET=.*$/m, `SESSION_SECRET=${randomBytes(48).toString('hex')}`);
  fs.writeFileSync(target, '# Local development: verification links appear on screen; no email is sent.\nNODE_ENV=development\nHOST=localhost\n' + template, { flag: 'wx' });
  console.log('Created local .env with a persistent session secret and loopback-only verification links. Open http://localhost:3000 after starting Reader.');
}
