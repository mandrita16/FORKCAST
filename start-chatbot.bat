@echo off
echo Starting ForkCast Chatbot Server...
echo.

REM Get the directory where this batch file is located
set SCRIPT_DIR=%~dp0

REM Change to the chatbot backend directory
cd /d "%SCRIPT_DIR%chatbot-data\fork cast chat bot\backend"

REM Check if virtual environment exists
if not exist ".venv" (
    echo Creating virtual environment...
    python -m venv .venv
)

REM Activate virtual environment and install requirements
echo Installing requirements...
call .venv\Scripts\activate.bat
pip install -r requirements.txt

REM Start the Flask server
echo.
echo Starting Flask chatbot server...
echo Server will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.
python app.py

pause

