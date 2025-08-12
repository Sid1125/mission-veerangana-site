@echo off
echo Building Mission Veerangana for Production...
echo.

echo [1/3] Setting production API URL...
echo VITE_API_URL=https://veerangana.com/api > .env.production
echo Production API URL set to: https://veerangana.com/api
echo.

echo [2/3] Building frontend...
npm run build
echo.

echo [3/3] Build complete!
echo.
echo Next steps:
echo 1. Upload 'dist' folder contents to server:/var/www/veerangana/frontend/
echo 2. Upload 'server' folder to server:/var/www/veerangana/server/
echo 3. Follow DEPLOYMENT-GODADDY-NGINX.md guide
echo.
echo Files ready for deployment:
echo - Frontend: dist/ folder
echo - Backend: server/ folder
echo.
pause
