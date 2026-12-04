@echo off
cd /d "%~dp0"
echo ============================================
echo   Deploying Portfolio to GitHub + Vercel...
echo ============================================
git add .
git diff --cached --quiet
if %errorlevel%==0 (
  echo No new changes to commit. Everything is already up to date!
  pause
  exit /b 0
)
for /f "tokens=1-3 delims=/ " %%a in ('date /t') do set mydate=%%c-%%b-%%a
for /f "tokens=1-2 delims=: " %%a in ('time /t') do set mytime=%%a:%%b
git commit -m "Update portfolio (%mydate% %mytime%)"
git push origin main
echo.
echo Done! Vercel will automatically update https://danielvictor-pm.vercel.app in ~15 seconds.
pause
