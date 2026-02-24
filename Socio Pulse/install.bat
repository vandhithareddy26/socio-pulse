@echo off
echo Installing Socio Pulse API Dependencies...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js is installed.
echo.

REM Install dependencies
echo Installing npm packages...
npm install

if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo ✅ Installation completed successfully!
echo.
echo Next steps:
echo 1. Copy env-template.txt to .env
echo 2. Add your API keys to the .env file
echo 3. Run: npm start
echo 4. Open index.html in your browser
echo.
pause
