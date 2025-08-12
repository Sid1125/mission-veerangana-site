@echo off
echo Resetting CSV file to fix column alignment...
echo.

echo Creating new CSV file with correct headers...
echo ID,Full Name,Email,Phone,Enrollment Number,Department/Institute,Comments,Created At > server\registrations.csv

echo.
echo ✅ CSV file reset successfully!
echo.
echo 📋 New CSV headers:
type server\registrations.csv
echo.
echo 🔄 Please restart your backend server:
echo    cd server
echo    npm run dev
echo.
echo 📝 Note: All previous registrations have been cleared.
echo    New registrations will now display correctly.
echo.
pause
