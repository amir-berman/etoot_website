@echo off
echo 🚀 Setting up Etoot Website...
echo ================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    echo Visit: https://nodejs.org/
    pause
    exit /b 1
)

REM Check Node.js version
for /f "tokens=1,2 delims=." %%a in ('node --version') do set NODE_VERSION=%%a
set NODE_VERSION=%NODE_VERSION:~1%
if %NODE_VERSION% lss 18 (
    echo ❌ Node.js version 18+ is required. Current version: 
    node --version
    echo Please upgrade Node.js to version 18 or higher.
    pause
    exit /b 1
)

echo ✅ Node.js version: 
node --version

REM Check if npm is installed
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo ✅ npm version: 
npm --version

REM Install dependencies
echo 📦 Installing dependencies...
npm install

if %errorlevel% equ 0 (
    echo ✅ Dependencies installed successfully!
) else (
    echo ❌ Failed to install dependencies. Please check the error above.
    pause
    exit /b 1
)

REM Create environment file
if not exist .env.local (
    echo 🔧 Creating environment file...
    copy env.example .env.local >nul
    echo ✅ Environment file created. Please edit .env.local with your configuration.
) else (
    echo ℹ️  Environment file already exists.
)

REM Build the project to check for errors
echo 🔨 Building project to check for errors...
npm run build

if %errorlevel% equ 0 (
    echo ✅ Build successful! The project is ready to run.
    echo.
    echo 🎉 Setup complete! You can now:
    echo    • Run 'npm run dev' to start the development server
    echo    • Open http://localhost:3000 in your browser
    echo    • Edit .env.local with your configuration
    echo    • Customize content in the component files
    echo.
    echo 🚀 Happy coding!
) else (
    echo ❌ Build failed. Please check the error above.
    pause
    exit /b 1
)

pause
