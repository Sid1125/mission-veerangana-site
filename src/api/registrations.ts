// Real backend API implementation for production
// Backend server handles CSV file storage and management

import { Registration } from '@/config/site';

// Backend API base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://mission-veerangana-site-backend.onrender.com:10000/api';

export async function submitRegistration(data: Omit<Registration, 'id' | 'createdAt'>): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      return { success: false, error: result.error || 'Failed to submit registration' };
    }

    return { success: true };
  } catch (error) {
    console.error('Registration submission error:', error);
    return { success: false, error: 'Network error. Please check if the backend server is running.' };
  }
}

export async function getRegistrations(): Promise<Registration[]> {
  try {
    const response = await fetch(`${API_BASE_URL}/registrations`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch registrations');
    }

    return await response.json();
  } catch (error) {
    console.error('Get registrations error:', error);
    return [];
  }
}

export async function deleteRegistration(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/registrations/${id}`, {
      method: 'DELETE',
    });

    const result = await response.json();

    if (!response.ok) {
      return { success: false, error: result.error || 'Failed to delete registration' };
    }

    return { success: true };
  } catch (error) {
    console.error('Delete registration error:', error);
    return { success: false, error: 'Network error. Please check if the backend server is running.' };
  }
}

export function getRegistrationsCSV(): string {
  // This function is now replaced by the downloadCSV function
  // that directly downloads from the server
  return '';
}

// New function to directly download CSV from server
export function downloadRegistrationsCSV(): void {
  const csvUrl = `${API_BASE_URL}/registrations/csv`;
  const link = document.createElement('a');
  link.href = csvUrl;
  link.download = 'veerangana-registrations.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/*
PRODUCTION BACKEND EXAMPLE:

For a real backend implementation, you would create endpoints like:

1. POST /api/register - to submit registrations
2. GET /api/admin/registrations - to get all registrations (with auth)
3. GET /api/admin/registrations/csv - to download CSV (with auth)

Example Express.js routes:

app.post('/api/register', async (req, res) => {
  try {
    const registration = {
      id: uuidv4(),
      ...req.body,
      createdAt: new Date().toISOString()
    };
    
    // Save to database (MongoDB, PostgreSQL, etc.)
    await db.registrations.create(registration);
    
    // Also append to CSV file
    const csvRow = `${registration.id},"${registration.fullName}",...\n`;
    fs.appendFileSync('registrations.csv', csvRow);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get('/api/admin/registrations', authenticateAdmin, async (req, res) => {
  const registrations = await db.registrations.findAll();
  res.json(registrations);
});

app.get('/api/admin/registrations/csv', authenticateAdmin, (req, res) => {
  res.download('registrations.csv');
});
*/
