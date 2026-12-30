@echo off
setlocal
cd /d "%~dp0"

echo Starting the DAMPINGI Next.js development server...
echo Keep this window open while using the app.
call npm run dev
echo.
echo DAMPINGI server stopped.
pause
