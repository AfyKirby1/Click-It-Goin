@echo off
echo.
echo ========================================
echo    Click-It-Goin: Infinite Clicker Game
echo ========================================
echo.
echo Starting the game server...
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.8+ from https://python.org
    pause
    exit /b 1
)

REM Check if requirements are installed
if not exist "requirements.txt" (
    echo ERROR: requirements.txt not found
    pause
    exit /b 1
)

REM Install requirements if needed
echo Installing/updating dependencies...
pip install -r requirements.txt

REM Start the Flask server
echo.
echo Starting Flask server...
echo Game will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the server
echo.

python app.py

pause
