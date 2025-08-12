# Mission Veerangana Backend Server

This is the backend server for the Mission Veerangana registration system. It handles CSV file storage on the server and provides API endpoints for registration management.

## Features

✅ **Server-side CSV storage** - No browser localStorage  
✅ **Meaningful ID generation** - Human-readable registration IDs  
✅ **Phone number normalization** - Automatically removes +91 prefix  
✅ **Real-time CSV updates** - CSV file updated after each registration  
✅ **Direct file downloads** - Download CSV directly from server  
✅ **Admin API** - View and manage registrations  

## Setup Instructions

### 1. Install Dependencies

```bash
cd server
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3001`

### 3. Start Production Server

```bash
npm start
```

## API Endpoints

### Public Endpoints
- `POST /api/register` - Submit new registration
- `GET /api/health` - Health check

### Admin Endpoints
- `GET /api/registrations` - Get all registrations (JSON)
- `GET /api/registrations/csv` - Download CSV file
- `DELETE /api/registrations/:id` - Delete registration (not implemented)

## File Storage

- **CSV File**: `server/registrations.csv`
- **Headers**: ID, Full Name, Email, Phone, Enrollment Number, Department/Institute, Comments, Created At
- **Auto-created**: File is automatically created on first registration

## ID Format

Registration IDs follow this pattern:
```
MV-FIRSTNAME-INITIALS-YYYYMMDD-HHMMSS
```

**Example**: `MV-priya-PS-20250812-143000`

## Phone Number Handling

- Automatically removes "+91" prefix
- Handles variations like "+91 ", "+91-"
- Normalizes to 10-digit format

## Deployment

### Option 1: Local Server
1. Run `npm start` in the server directory
2. Access at `http://localhost:3001`

### Option 2: Cloud Deployment
Deploy to platforms like:
- Heroku
- Railway
- DigitalOcean App Platform
- AWS EC2
- Vercel (for serverless)

### Environment Variables
Create `.env` file in server directory:
```
PORT=3001
NODE_ENV=production
```

## File Management

- CSV file is stored in the server directory
- Backups should be created regularly
- File can be accessed directly from the server filesystem
- Downloads work through the `/api/registrations/csv` endpoint

## Security Notes

⚠️ **Production Considerations**:
- Add authentication for admin endpoints
- Use HTTPS in production
- Implement rate limiting
- Add input validation
- Set up file rotation for large CSV files
- Implement proper error logging

## Integration with Frontend

Update frontend environment:
```bash
# In main project directory
echo "VITE_API_URL=http://localhost:3001/api" > .env.local
```

For production:
```bash
echo "VITE_API_URL=https://your-domain.com/api" > .env.production
```
