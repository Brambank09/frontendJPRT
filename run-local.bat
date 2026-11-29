@echo off
setlocal
cd /d "%~dp0frontend"
echo [1/3] Install dependency frontend...
call npm install
if errorlevel 1 goto failed

echo [2/3] Build React ke static Spring Boot...
call npm run build
if errorlevel 1 goto failed

echo [3/3] Jalankan satu server Spring Boot...
cd /d "%~dp0backend"
call mvn spring-boot:run
if errorlevel 1 goto failed
goto end
:failed
echo.
echo Ada langkah yang gagal. Periksa pesan error di atas.
pause
:end
endlocal
