@echo off
setlocal
cd /d "%~dp0frontend"
call npm install
if errorlevel 1 goto failed
call npm run build
if errorlevel 1 goto failed
cd /d "%~dp0backend"
call mvn clean package
if errorlevel 1 goto failed
echo.
echo Berhasil. File JAR ada di backend\target\jprt-backend-1.0.0.jar
goto end
:failed
echo Proses build gagal. Periksa pesan error di atas.
pause
:end
endlocal
