@echo off
echo Installing Mission Veerangana System...
echo.

echo [1/4] Installing frontend dependencies...
npm install
echo.

echo [2/4] Installing backend dependencies...
cd server
npm install
cd ..
echo.

echo [3/4] Creating environment file...
if not exist .env.local (
    echo VITE_API_URL=http://localhost:3001/api > .env.local
    echo Environment file created!
) else (
    echo Environment file already exists.
)
echo.

echo [4/4] Setup complete!
echo.
echo To start the system:
echo 1. Start backend: cd server && npm run dev
echo 2. Start frontend: npm run dev
echo 3. Access admin panel with password: misision@veerangana@2025
echo.
echo CSV file will be saved at: server\registrations.csv
echo.
pause
