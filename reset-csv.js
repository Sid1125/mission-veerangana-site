// Script to reset the CSV file with correct headers
// Run this to fix the data alignment issue

import fs from 'fs';
import path from 'path';

const CSV_FILE_PATH = path.join(process.cwd(), 'server', 'registrations.csv');
const CSV_HEADERS = 'ID,Full Name,Email,Phone,Enrollment Number,Department/Institute,Comments,Created At\n';

console.log('🔄 Resetting CSV file...');
console.log('📁 CSV file path:', CSV_FILE_PATH);

try {
  // Check if file exists
  if (fs.existsSync(CSV_FILE_PATH)) {
    console.log('📋 Current CSV content:');
    const currentContent = fs.readFileSync(CSV_FILE_PATH, 'utf8');
    console.log(currentContent);
    console.log('---');
  }

  // Write new headers
  fs.writeFileSync(CSV_FILE_PATH, CSV_HEADERS, 'utf8');
  
  console.log('✅ CSV file reset successfully!');
  console.log('📋 New CSV headers:');
  console.log(CSV_HEADERS.trim());
  console.log('');
  console.log('🔄 Please restart your backend server:');
  console.log('   cd server');
  console.log('   npm run dev');
  console.log('');
  console.log('📝 Note: All previous registrations have been cleared.');
  console.log('   New registrations will now display correctly.');

} catch (error) {
  console.error('❌ Error resetting CSV file:', error);
}
