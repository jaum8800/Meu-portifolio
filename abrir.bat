@echo off
cd /d "%~dp0"
if not exist node_modules call npm install
if errorlevel 1 (
  echo Nao foi possivel instalar. Confira se o Node.js 22 esta instalado.
  pause
  exit /b 1
)
call npm run dev -- --open
