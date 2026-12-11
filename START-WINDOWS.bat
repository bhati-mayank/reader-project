@echo off
setlocal
cd /d "%~dp0"
node -e "const [a,b]=process.versions.node.split('.').map(Number); if(a<22 || (a===22 && b<5)){console.error('Reader requires Node.js 22.5+'); process.exit(1)}"
if errorlevel 1 (
  pause
  exit /b 1
)
call npm ci
if errorlevel 1 (
  pause
  exit /b 1
)
call npm start
pause
