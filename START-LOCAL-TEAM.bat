@echo off
chcp 65001 >nul
title PixelNodes - komanda ucun lokal sayt
cd /d "%~dp0"

rem ---- Same as START-LOCAL.bat, but the site is also shared on the local network (team preview) ----

rem ---- Node.js var? (yoxdursa standart qovluqda axtar) ----
where node >nul 2>nul
if errorlevel 1 (
  if exist "%ProgramFiles%\nodejs\node.exe" set "PATH=%ProgramFiles%\nodejs;%PATH%"
)
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js tapilmadi.
  echo  Saytı lokalda açmaq üçün Node.js lazımdır ^(pulsuzdur^).
  echo.
  echo  1. Bu ünvana gir: https://nodejs.org
  echo  2. "LTS" yazılan düyməni bas və yüklə.
  echo  3. Quraşdır ^(hər yerdə "Next" bas^), sonra bu faylı yenidən iki dəfə kliklə.
  echo.
  pause
  exit /b 1
)

rem ---- İlk dəfə: lazımi paketləri qur ----
if not exist "node_modules\" (
  echo.
  echo  İlk açılış: lazımi paketlər qurulur, bir dəqiqə gözlə...
  call npm install --no-fund --no-audit
  if errorlevel 1 (
    echo.
    echo  Paketləri qurmaq alınmadı. İnternet bağlantısını yoxla və faylı yenidən aç.
    pause
    exit /b 1
  )
)

rem ---- Serveri şəbəkədə paylaşaraq başlat ----
echo.
echo  Sayt açılır və eyni şəbəkədəki komanda üçün də paylaşılır.
echo  Aşağıda "http://192.168...." kimi link görünəcək: onu komandaya göndər.
echo  Windows icazə pəncərəsi çıxsa, "Allow access" ^(İcazə ver^) bas.
echo  Dayandırmaq üçün bu pəncərəni bağla.
echo.
set "OPEN_BROWSER=1"
set "HOST=0.0.0.0"
node code\backend\dev-server.js
echo.
pause
