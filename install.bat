@echo off
echo ========================================
echo   SystemMonitor - Installing...
echo ========================================
echo.
echo Installing required Python packages...
echo.

pip install -r requirements.txt

echo.
echo ========================================
echo   Installation Complete!
echo ========================================
echo.
echo To start SystemMonitor in taskbar:
echo Run: start_tray.bat
echo.
pause
