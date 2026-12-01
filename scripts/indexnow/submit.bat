@echo off
setlocal
if "%INDEXNOW_KEY%"=="" (
  echo ERROR: INDEXNOW_KEY is not set.
  exit /b 1
)
if "%INDEXNOW_HOST%"=="" (
  echo ERROR: INDEXNOW_HOST is not set.
  exit /b 1
)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0submit.ps1"
if errorlevel 1 exit /b 1
echo Note: API acceptance does not mean search engines have indexed the URLs.
endlocal
