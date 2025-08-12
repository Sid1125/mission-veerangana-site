// Example backend implementation for Mission Veerangana registration system
// This is a complete Node.js/Express server that can be used in production

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 3001;

// Admin authentication - in production, use proper auth system
const ADMIN_KEY = process.env.ADMIN_KEY || 'veerangana2024';

// File paths
const REGISTRATIONS_FILE = path.join(__dirname, 'registrations.json');
const CSV_FILE = path.join(__dirname, 'registrations.csv');

// Middleware
app.use(cors());
app.use(express.json());

// Ensure files exist
if (!fs.existsSync(REGISTRATIONS_FILE)) {
  fs.writeFileSync(REGISTRATIONS_FILE, '[]');
}

if (!fs.existsSync(CSV_FILE)) {
  fs.writeFileSync(CSV_FILE, 'ID,Full Name,Email,Phone,Organization,Comments,Created At\n');
}

// Helper functions
function readRegistrations() {
  const data = fs.readFileSync(REGISTRATIONS_FILE, 'utf8');
  return JSON.parse(data);
}

function writeRegistrations(registrations) {
  fs.writeFileSync(REGISTRATIONS_FILE, JSON.stringify(registrations, null, 2));
}

function appendToCSV(registration) {
  const csvRow = `${registration.id},"${registration.fullName}","${registration.email}","${registration.phone}","${registration.organization || ''}","${registration.comments || ''}","${registration.createdAt}"\n`;
  fs.appendFileSync(CSV_FILE, csvRow);
}

function authenticateAdmin(req, res, next) {
  const adminKey = req.headers['x-admin-key'];
  if (!adminKey || adminKey !== ADMIN_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

// Routes

// Public registration endpoint
app.post('/api/register', (req, res) => {
  try {
    const { fullName, email, phone, organization, comments } = req.body;

    // Validation
    if (!fullName || !email || !phone) {
      return res.status(400).json({ error: 'Full name, email, and phone are required' });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (!/^[+]?[0-9\s-]{7,15}$/.test(phone)) {
      return res.status(400).json({ error: 'Invalid phone number format' });
    }

    // Create registration
    const registration = {
      id: uuidv4(),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      organization: organization?.trim() || undefined,
      comments: comments?.trim() || undefined,
      createdAt: new Date().toISOString()
    };

    // Save to JSON file
    const registrations = readRegistrations();
    registrations.push(registration);
    writeRegistrations(registrations);

    // Append to CSV file
    appendToCSV(registration);

    console.log(`New registration: ${fullName} (${email})`);

    res.json({ success: true });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Admin endpoints (require authentication)

// Get all registrations
app.get('/api/admin/registrations', authenticateAdmin, (req, res) => {
  try {
    const registrations = readRegistrations();
    res.json(registrations);
  } catch (error) {
    console.error('Error fetching registrations:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Download CSV
app.get('/api/admin/registrations/csv', authenticateAdmin, (req, res) => {
  try {
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="veerangana-registrations.csv"');
    
    const csvContent = fs.readFileSync(CSV_FILE, 'utf8');
    res.send(csvContent);
  } catch (error) {
    console.error('Error downloading CSV:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Mission Veerangana backend running on port ${PORT}`);
  console.log(`Admin key: ${ADMIN_KEY}`);
});

/*
DEPLOYMENT INSTRUCTIONS:

1. Install dependencies:
   npm init -y
   npm install express cors uuid

2. Set environment variables:
   ADMIN_KEY=your-secure-admin-key
   PORT=3001

3. Run the server:
   node backend-example.js

4. Update frontend API calls:
   Replace the mock localStorage implementation in src/api/registrations.ts
   with actual HTTP calls to this backend:

   export async function submitRegistration(data) {
     const response = await fetch('/api/register', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(data)
     });
     return response.json();
   }

   export async function getRegistrations() {
     const response = await fetch('/api/admin/registrations', {
       headers: { 'X-Admin-Key': adminKey }
     });
     return response.json();
   }

5. For production, consider using:
   - A proper database (MongoDB, PostgreSQL, etc.)
   - JWT authentication for admin access
   - Rate limiting and security middleware
   - HTTPS/SSL certificates
   - Process manager like PM2
   - Reverse proxy like Nginx
*/
