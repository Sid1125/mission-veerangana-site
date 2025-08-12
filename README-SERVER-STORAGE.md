# Mission Veerangana Registration System

A complete registration system for the Mission Veerangana Self-Defence Workshop with server-side CSV storage.

## ✨ New Features

✅ **Server-side CSV Storage** - No more browser localStorage!  
✅ **Meaningful Registration IDs** - Human-readable format  
✅ **Phone Number Normalization** - Auto-removes +91 prefix  
✅ **Real-time CSV Updates** - File updated after each registration  
✅ **Direct File Downloads** - Download CSV from server  
✅ **Encrypted Admin Access** - Secure admin panel  

## 🏗 Architecture

- **Frontend**: React + Vite + TypeScript
- **Backend**: Node.js + Express
- **Storage**: CSV file on server (no database needed)
- **Admin**: Password-protected panel with encrypted authentication

## 🚀 Quick Start

### Option 1: Automated Setup (Windows)
```bash
# Run the setup script
setup.bat
```

### Option 2: Manual Setup

1. **Install Dependencies**
```bash
# Frontend
npm install

# Backend
cd server
npm install
cd ..
```

2. **Start Backend Server**
```bash
cd server
npm run dev
```
Server starts at `http://localhost:3001`

3. **Start Frontend** (new terminal)
```bash
npm run dev
```
Frontend starts at `http://localhost:5173`

## 📊 Registration System

### How Registrations Work

1. **User submits form** → Phone number auto-normalized (removes +91)
2. **Backend processes** → Generates meaningful ID + saves to CSV
3. **CSV file updated** → Real-time append to `server/registrations.csv`
4. **Admin can download** → Direct file download from server

### Registration ID Format
```
MV-FIRSTNAME-INITIALS-YYYYMMDD-HHMMSS
```
**Examples:**
- Priya Sharma → `MV-priya-PS-20250812-143000`
- Raj Kumar Singh → `MV-raj-RKS-20250812-143001`

### Phone Number Handling
- User enters: `+91 9876543210` → Stored as: `9876543210`
- User enters: `+91-9876543210` → Stored as: `9876543210`
- Works in real-time while typing

## 🔐 Admin Panel

**Access**: `http://localhost:5173/admin`  
**Password**: `misision@veerangana@2025`

### Admin Features:
- View all registrations in table format
- Download complete CSV file from server
- Delete registrations (optional)
- Real-time data from server

## 📁 File Storage

### CSV File Location
```
server/registrations.csv
```

### CSV Format
```csv
ID,Full Name,Email,Phone,Enrollment Number,Department/Institute,Comments,Created At
MV-priya-PS-20250812-143000,"Priya Sharma","priya@email.com","9876543210","","XYZ College","","2025-08-12T14:30:00.000Z"
```

### File Management
- **Auto-created**: File created automatically on first registration
- **Real-time updates**: Appended to after each registration
- **Direct access**: File can be accessed from server filesystem
- **Backup friendly**: Standard CSV format for easy backups

## 🌐 API Endpoints

### Public APIs
```http
POST /api/register          # Submit registration
GET  /api/health             # Server health check
```

### Admin APIs
```http
GET  /api/registrations      # Get all registrations (JSON)
GET  /api/registrations/csv  # Download CSV file
```

## 🔧 Configuration

### Environment Variables
Create `.env.local` in root directory:
```bash
VITE_API_URL=http://localhost:3001/api
```

For production:
```bash
VITE_API_URL=https://your-server-domain.com/api
```

## 🚀 Production Deployment

### Backend Options
1. **VPS/Cloud Server** (Recommended)
   - DigitalOcean Droplet
   - AWS EC2
   - Railway
   - Heroku

2. **Serverless** (For low traffic)
   - Vercel Functions
   - Netlify Functions

### Frontend Options
- Vercel (Recommended)
- Netlify
- GitHub Pages

### Deployment Steps
1. Deploy backend to cloud server
2. Update `VITE_API_URL` in frontend
3. Deploy frontend to static hosting
4. Test registration flow
5. Setup CSV file backups

## 📋 Project Structure

```
veerangana-campaign-site/
├── server/                 # Backend API server
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   ├── registrations.csv  # CSV storage (auto-created)
│   └── README.md          # Backend documentation
├── src/                   # Frontend React app
│   ├── api/               # API integration
│   ├── components/        # React components
│   ├── pages/             # Route pages
│   └── utils/             # Utility functions
├── .env.local            # Environment configuration
├── setup.bat             # Windows setup script
└── package.json          # Frontend dependencies
```

## 🔒 Security Features

- **Encrypted admin password** (XOR + hex encoding)
- **Phone number validation** and normalization
- **Input sanitization** for CSV safety
- **CORS protection** for API endpoints
- **Rate limiting ready** (add in production)

## 📝 Usage Examples

### Registration Flow
1. User visits website
2. Fills registration form
3. Enters phone as "+91 9876543210"
4. System auto-converts to "9876543210"
5. Generates ID: "MV-john-JD-20250812-143000"
6. Saves to server CSV file
7. User sees success message

### Admin Flow
1. Admin visits `/admin`
2. Enters password: "misision@veerangana@2025"
3. Views all registrations in table
4. Clicks "Download CSV"
5. Gets complete CSV file from server

## 🛠 Development

### Adding New Fields
1. Update Registration type in `src/config/site.ts`
2. Add field to registration form
3. Update CSV headers in `server/server.js`
4. Update admin table columns

### Changing Admin Password
1. Generate new encrypted password
2. Update `adminKey` in `src/config/site.ts`

## 📞 Support

For issues or questions:
1. Check the server logs in terminal
2. Verify CSV file permissions
3. Ensure backend server is running
4. Check network connectivity between frontend/backend

## 🎯 Next Steps

- [ ] Add authentication middleware for admin APIs
- [ ] Implement CSV file rotation for large datasets
- [ ] Add email notifications for new registrations
- [ ] Create automated backups
- [ ] Add registration analytics dashboard
- [ ] Implement bulk operations for admin
