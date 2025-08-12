import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// CSV file path
const CSV_FILE_PATH = path.join(__dirname, 'registrations.csv');
const CSV_HEADERS = 'ID,Full Name,Email,Phone,Enrollment Number,Department/Institute,Comments,Created At\n';

// Middleware
app.use(cors());
app.use(express.json());

// Helper functions
function generateMeaningfulId(fullName) {
  const timestamp = new Date();
  const dateStr = timestamp.toISOString().split('T')[0].replace(/-/g, ''); // YYYYMMDD
  const timeStr = timestamp.toTimeString().split(' ')[0].replace(/:/g, ''); // HHMMSS
  
  // Extract initials and first part of name
  const nameParts = fullName.trim().split(/\s+/);
  const initials = nameParts.map(part => part.charAt(0).toUpperCase()).join('');
  const firstName = nameParts[0].toLowerCase().replace(/[^a-z]/g, '').substring(0, 6);
  
  // Format: MV-FIRSTNAME-INITIALS-YYYYMMDD-HHMMSS
  return `MV-${firstName}-${initials}-${dateStr}-${timeStr}`;
}

function normalizePhone(phone) {
  let normalizedPhone = phone.trim();
  // Remove +91 prefix if present (with or without space/dash)
  if (normalizedPhone.startsWith('+91')) {
    normalizedPhone = normalizedPhone.substring(3).trim();
    // Remove leading space or dash if present
    if (normalizedPhone.startsWith(' ') || normalizedPhone.startsWith('-')) {
      normalizedPhone = normalizedPhone.substring(1).trim();
    }
  }
  return normalizedPhone;
}

function escapeCSV(value) {
  if (!value) return '""';
  // Escape double quotes and wrap in quotes
  return `"${String(value).replace(/"/g, '""')}"`;
}

function initializeCSVFile() {
  // Create CSV file if it doesn't exist
  if (!fs.existsSync(CSV_FILE_PATH)) {
    fs.writeFileSync(CSV_FILE_PATH, CSV_HEADERS, 'utf8');
    console.log('✅ CSV file initialized at:', CSV_FILE_PATH);
  }
}

// Initialize CSV file on server start
initializeCSVFile();

// API Routes

// POST /api/register - Add new registration
app.post('/api/register', (req, res) => {
  try {
    const { fullName, email, phone, enrollmentNumber, organization, comments } = req.body;

    // Validation
    if (!fullName || !email || !phone) {
      return res.status(400).json({ 
        success: false, 
        error: 'Full name, email, and phone are required' 
      });
    }

    // Normalize phone and generate ID
    const normalizedPhone = normalizePhone(phone);
    const id = generateMeaningfulId(fullName);
    const createdAt = new Date().toISOString();

    // Create CSV row
    const csvRow = [
      escapeCSV(id),
      escapeCSV(fullName.trim()),
      escapeCSV(email.trim()),
      escapeCSV(normalizedPhone),
      escapeCSV(enrollmentNumber?.trim() || ''),
      escapeCSV(organization?.trim() || ''),
      escapeCSV(comments?.trim() || ''),
      escapeCSV(createdAt)
    ].join(',') + '\n';

    // Append to CSV file
    fs.appendFileSync(CSV_FILE_PATH, csvRow, 'utf8');

    console.log(`✅ Registration added: ${fullName} (${id})`);

    res.json({ 
      success: true, 
      message: 'Registration saved successfully',
      id: id 
    });

  } catch (error) {
    console.error('❌ Registration error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to save registration' 
    });
  }
});

// GET /api/registrations/csv - Download CSV file
app.get('/api/registrations/csv', (req, res) => {
  try {
    if (!fs.existsSync(CSV_FILE_PATH)) {
      // Initialize empty CSV if file doesn't exist
      initializeCSVFile();
    }

    // Set headers for file download
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="veerangana-registrations.csv"');

    // Stream the file
    const fileStream = fs.createReadStream(CSV_FILE_PATH);
    fileStream.pipe(res);

    console.log('📥 CSV file downloaded');

  } catch (error) {
    console.error('❌ CSV download error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to download CSV file' 
    });
  }
});

// GET /api/registrations - Get all registrations as JSON (for admin panel)
app.get('/api/registrations', (req, res) => {
  try {
    if (!fs.existsSync(CSV_FILE_PATH)) {
      return res.json([]);
    }

    const csvContent = fs.readFileSync(CSV_FILE_PATH, 'utf8');
    const lines = csvContent.split('\n').filter(line => line.trim());
    
    if (lines.length <= 1) {
      return res.json([]); // Only headers, no data
    }

    // Parse CSV to JSON
    const registrations = [];
    for (let i = 1; i < lines.length; i++) { // Skip header
      const line = lines[i];
      if (line.trim()) {
        try {
          // Parse CSV line with proper handling of quoted fields
          const values = [];
          let current = '';
          let inQuotes = false;
          let pos = 0;
          
          while (pos < line.length) {
            const char = line[pos];
            
            if (char === '"') {
              if (inQuotes && line[pos + 1] === '"') {
                // Escaped quote
                current += '"';
                pos += 2;
              } else {
                // Toggle quote state
                inQuotes = !inQuotes;
                pos++;
              }
            } else if (char === ',' && !inQuotes) {
              // Field separator
              values.push(current);
              current = '';
              pos++;
            } else {
              current += char;
              pos++;
            }
          }
          
          // Push the last field
          values.push(current);
          const cleanValues = values;
          
          // Ensure we have at least 8 columns, pad with empty strings if needed
          while (cleanValues.length < 8) {
            cleanValues.push('');
          }
          
          // Validate that we have the minimum required fields (ID, Name, Email)
          if (cleanValues[0] && cleanValues[1] && cleanValues[2]) {
            registrations.push({
              id: cleanValues[0],
              fullName: cleanValues[1],
              email: cleanValues[2],
              phone: cleanValues[3] || '',
              enrollmentNumber: cleanValues[4] || undefined,
              organization: cleanValues[5] || undefined,
              comments: cleanValues[6] || undefined,
              createdAt: cleanValues[7] || new Date().toISOString()
            });
          } else {
            console.warn(`⚠️  Skipping malformed CSV line ${i + 1} (missing required fields):`);
            console.warn(`     ID: '${cleanValues[0] || 'MISSING'}'`);
            console.warn(`     Name: '${cleanValues[1] || 'MISSING'}'`);
            console.warn(`     Email: '${cleanValues[2] || 'MISSING'}'`);
            console.warn(`     Raw line: ${line}`);
          }
        } catch (parseError) {
          console.error(`❌ Error parsing CSV line ${i + 1}:`, parseError);
          console.error(`   Line content: ${line}`);
        }
      }
    }

    res.json(registrations);

  } catch (error) {
    console.error('❌ Get registrations error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to get registrations' 
    });
  }
});

// DELETE /api/registrations/:id - Delete registration
app.delete('/api/registrations/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    if (!fs.existsSync(CSV_FILE_PATH)) {
      return res.status(404).json({ 
        success: false, 
        error: 'No registrations found' 
      });
    }

    const csvContent = fs.readFileSync(CSV_FILE_PATH, 'utf8');
    const lines = csvContent.split('\n');
    
    if (lines.length <= 1) {
      return res.status(404).json({ 
        success: false, 
        error: 'Registration not found' 
      });
    }

    // Find and remove the registration with matching ID
    const header = lines[0];
    const dataLines = lines.slice(1).filter(line => line.trim());
    
    let found = false;
    const filteredLines = dataLines.filter(line => {
      if (line.trim()) {
        // Simple check if line starts with the ID
        const firstColumn = line.split(',')[0].replace(/"/g, '');
        if (firstColumn === id) {
          found = true;
          return false; // Remove this line
        }
      }
      return true; // Keep this line
    });

    if (!found) {
      return res.status(404).json({ 
        success: false, 
        error: 'Registration not found' 
      });
    }

    // Write back to CSV file
    const newContent = header + '\n' + filteredLines.join('\n') + (filteredLines.length > 0 ? '\n' : '');
    fs.writeFileSync(CSV_FILE_PATH, newContent, 'utf8');

    console.log(`✅ Registration deleted: ${id}`);

    res.json({ 
      success: true, 
      message: 'Registration deleted successfully' 
    });

  } catch (error) {
    console.error('❌ Delete registration error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to delete registration' 
    });
  }
});

// GET /api/health - Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Veerangana backend server is running',
    csvFile: fs.existsSync(CSV_FILE_PATH) ? 'exists' : 'missing'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Veerangana backend server running on http://localhost:${PORT}`);
  console.log(`📁 CSV file location: ${CSV_FILE_PATH}`);
});
