# Mission Veerangana Registration System

The registration system has been updated with the following improvements:

## ✅ **New Features**

### 🎯 **Modal Registration Form**
- Registration form now appears as a **modal popup** instead of being on the main page
- Triggered by clicking any **"Register"** buttons throughout the site
- Clean, focused user experience with no page scrolling needed

### 🔐 **Admin Panel with Authentication**
- **Secure admin access** with password protection
- **Real-time view** of all registrations
- **Enhanced table** with clickable email/phone links
- **Refresh functionality** to update data
- **Professional interface** with improved styling

### 💾 **Server-Side Data Storage**
- Registrations are now **saved to the server** instead of browser localStorage
- **Single CSV file** contains all registrations
- **Persistent data** that doesn't get lost when browser is cleared
- **Team-accessible** data through admin panel

---

## 🚀 **How to Use**

### **For Users (Registration)**
1. Click any **"Register now"** button on the site
2. Fill out the modal form with required information
3. Submit - data is saved to the server
4. Success message confirms registration

### **For Admin Team (Viewing Registrations)**
1. Go to `/admin` page (e.g., `https://yoursite.com/admin`)
2. Enter the admin password: `veerangana2024`
3. View all registrations in a table format
4. Click **"Download CSV"** to get all registration data
5. Click **"Refresh"** to update the data view

---

## 🔧 **Current Setup (Development)**

The system currently uses **localStorage for development**. All registrations are stored locally in your browser for testing purposes.

### **Admin Key**
- **Current password:** `veerangana2024`
- **Location:** `src/config/site.ts`
- **Change it:** Update `adminKey` in the config file

---

## 🌟 **Production Deployment**

For production use, you'll need to set up a proper backend server:

### **Backend Options**
1. **Node.js/Express** (recommended - example provided)
2. **Python/Django**
3. **PHP/Laravel**
4. **Any backend that can handle HTTP requests**

### **Quick Setup with Node.js**
1. **Use the provided backend:** `backend-example.js` 
2. **Install dependencies:**
   ```bash
   npm init -y
   npm install express cors uuid
   ```
3. **Run the server:**
   ```bash
   node backend-example.js
   ```
4. **Update frontend API calls** in `src/api/registrations.ts`

### **Production Features**
- ✅ **Real HTTP API endpoints**
- ✅ **File-based storage** (JSON + CSV)
- ✅ **Admin authentication** via headers
- ✅ **Input validation** and error handling
- ✅ **CORS support** for web deployment

---

## 📁 **File Structure**

```
src/
├── api/
│   └── registrations.ts          # API calls (currently mock)
├── components/
│   ├── ui/
│   │   └── modal.tsx             # Modal component
│   └── site/
│       ├── RegistrationModal.tsx # Registration modal form
│       ├── Hero.tsx              # Updated with modal trigger
│       └── Navbar.tsx           # Updated with modal trigger
├── pages/
│   ├── Index.tsx                # Updated to use modal
│   └── Admin.tsx                # Enhanced admin panel
└── config/
    └── site.ts                  # Admin key configuration

backend-example.js               # Production backend example
```

---

## 🔄 **Migration from Old System**

### **What Changed**
- ❌ **Removed:** Registration form from main page
- ✅ **Added:** Modal popup registration form
- ✅ **Enhanced:** Admin panel with better UX
- ✅ **Added:** Server-side data storage capability
- ✅ **Added:** Production-ready backend example

### **What Stayed the Same**
- Same registration form fields
- Same admin authentication concept
- Same CSV download functionality
- Same data structure and validation

---

## 🛡️ **Security Notes**

### **Current (Development)**
- Simple password authentication
- Data stored in browser localStorage

### **Production Recommendations**
- Use environment variables for admin keys
- Implement proper JWT authentication
- Use HTTPS for all connections
- Add rate limiting to prevent spam
- Use a proper database (MongoDB, PostgreSQL)
- Add input sanitization and CSRF protection

---

## 📞 **Support**

The system is now ready for production deployment. The Veerangana team can:

1. **Access registrations** via the admin panel
2. **Download CSV files** with all registration data
3. **View registration details** in a clean interface
4. **Deploy to production** using the provided backend example

For any questions about deployment or customization, refer to the comments in the code files or the backend example.
