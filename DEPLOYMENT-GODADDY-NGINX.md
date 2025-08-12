# Deploy Mission Veerangana to GoDaddy with Nginx

This guide covers hosting both frontend and backend on GoDaddy using Nginx as a reverse proxy.

## 🏗️ Architecture Overview

```
Domain (veerangana.com)
         ↓
    Nginx (Port 80/443)
    ├── Frontend (Static files)
    └── /api → Backend (Node.js on Port 3001)
```

## 📋 Prerequisites

### 1. GoDaddy Requirements
- **VPS or Dedicated Server** (not shared hosting)
- **Ubuntu 20.04+ or CentOS 8+** recommended
- **Root/sudo access**
- **Domain name** (e.g., veerangana.com)

### 2. Why VPS is Required
❌ **Shared hosting won't work** - No Node.js support  
✅ **VPS/Dedicated server needed** - Full control over environment  

## 🚀 Step-by-Step Deployment

### Phase 1: Server Setup

#### 1.1 Get GoDaddy VPS
1. Go to GoDaddy → **Web Hosting** → **VPS Hosting**
2. Choose a plan (minimum 2GB RAM recommended)
3. Select **Ubuntu 20.04 LTS**
4. Complete purchase and get server credentials

#### 1.2 Connect to Server
```bash
# Using PuTTY (Windows) or Terminal (Mac/Linux)
ssh root@your-server-ip
```

#### 1.3 Initial Server Setup
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install Nginx
apt install -y nginx

# Install PM2 (Process Manager)
npm install -g pm2

# Install Git
apt install -y git

# Check installations
node --version
npm --version
nginx -version
```

### Phase 2: Deploy Backend

#### 2.1 Upload Backend Code
```bash
# Create app directory
mkdir -p /var/www/veerangana
cd /var/www/veerangana

# Option A: Upload via Git
git clone https://your-repo-url.git .

# Option B: Upload via FTP/SCP
# Use FileZilla or WinSCP to upload your project files
```

#### 2.2 Setup Backend
```bash
# Navigate to server directory
cd /var/www/veerangana/server

# Install dependencies
npm install

# Create production environment file
cat > .env << EOF
NODE_ENV=production
PORT=3001
EOF

# Test backend
npm start
# Press Ctrl+C to stop
```

#### 2.3 Setup PM2 for Backend
```bash
# Create PM2 ecosystem file
cat > /var/www/veerangana/server/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'veerangana-backend',
    script: './server.js',
    cwd: '/var/www/veerangana/server',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    }
  }]
}
EOF

# Start backend with PM2
cd /var/www/veerangana/server
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save
pm2 startup

# Check status
pm2 status
pm2 logs veerangana-backend
```

### Phase 3: Deploy Frontend

#### 3.1 Build Frontend for Production
```bash
# On your local machine first:
# Update .env.production
echo "VITE_API_URL=https://veerangana.com/api" > .env.production

# Build frontend
npm run build

# Upload dist folder to server
```

#### 3.2 Upload Frontend Build
```bash
# On server: Create frontend directory
mkdir -p /var/www/veerangana/frontend

# Upload your dist folder contents to /var/www/veerangana/frontend
# You can use SCP, SFTP, or FileZilla
```

### Phase 4: Configure Nginx

#### 4.1 Create Nginx Configuration
```bash
# Create site configuration
cat > /etc/nginx/sites-available/veerangana << 'EOF'
server {
    listen 80;
    server_name veerangana.com www.veerangana.com;
    root /var/www/veerangana/frontend;
    index index.html;

    # Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/javascript application/json;

    # Frontend - Serve static files
    location / {
        try_files $uri $uri/ /index.html;
        
        # Security headers
        add_header X-Frame-Options "SAMEORIGIN";
        add_header X-Content-Type-Options "nosniff";
        add_header X-XSS-Protection "1; mode=block";
    }

    # Backend API - Proxy to Node.js
    location /api/ {
        proxy_pass http://localhost:3001/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }

    # Health check endpoint
    location /health {
        proxy_pass http://localhost:3001/api/health;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Security - Hide server version
    server_tokens off;

    # Prevent access to sensitive files
    location ~ /\. {
        deny all;
    }
    
    location ~ ^/(server|src)/ {
        deny all;
    }
}
EOF

# Enable the site
ln -sf /etc/nginx/sites-available/veerangana /etc/nginx/sites-enabled/

# Remove default site
rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
nginx -t

# Reload Nginx
systemctl reload nginx
systemctl enable nginx
```

### Phase 5: Domain Configuration

#### 5.1 Point Domain to Server
1. Go to **GoDaddy Domain Manager**
2. Find your domain → **DNS Management**
3. Update **A Record**:
   - **Name**: `@` (for veerangana.com)
   - **Value**: Your server IP address
   - **TTL**: 600
4. Add **CNAME Record** for www:
   - **Name**: `www`
   - **Value**: `veerangana.com`
   - **TTL**: 600

#### 5.2 Wait for DNS Propagation
```bash
# Check DNS propagation (wait 15-30 minutes)
nslookup veerangana.com
```

### Phase 6: SSL Certificate (HTTPS)

#### 6.1 Install Certbot
```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d veerangana.com -d www.veerangana.com

# Auto-renewal setup (already configured)
systemctl enable certbot.timer
```

#### 6.2 Updated Nginx Configuration with SSL
Certbot will automatically update your Nginx config, but here's what it should look like:

```bash
# Your final config will include:
# - Redirect HTTP to HTTPS
# - SSL certificate configuration
# - Enhanced security headers
```

## 🔧 File Upload Methods

### Method 1: Using SCP (Command Line)
```bash
# Upload frontend build
scp -r ./dist/* root@your-server-ip:/var/www/veerangana/frontend/

# Upload backend files
scp -r ./server/* root@your-server-ip:/var/www/veerangana/server/
```

### Method 2: Using FileZilla (GUI)
1. **Download FileZilla**
2. **Connect**: 
   - Host: `your-server-ip`
   - Username: `root`
   - Password: `your-server-password`
   - Port: `22`
3. **Upload files**:
   - `dist/` → `/var/www/veerangana/frontend/`
   - `server/` → `/var/www/veerangana/server/`

### Method 3: Using Git (Recommended for Updates)
```bash
# On server
cd /var/www/veerangana
git pull origin main

# Rebuild frontend if needed
cd frontend
npm run build

# Restart backend
pm2 restart veerangana-backend
```

## 📁 Final Directory Structure

```
/var/www/veerangana/
├── frontend/                # Built React app (from dist/)
│   ├── index.html
│   ├── assets/
│   └── ...
├── server/                  # Node.js backend
│   ├── server.js
│   ├── package.json
│   ├── registrations.csv    # CSV storage
│   └── ecosystem.config.js
└── README.md
```

## 🔄 Deployment Commands

### Initial Deployment
```bash
# On your local machine
npm run build
# Upload dist/ to server:/var/www/veerangana/frontend/

# On server
cd /var/www/veerangana/server
npm install
pm2 start ecosystem.config.js
systemctl reload nginx
```

### Updates
```bash
# Local changes
npm run build

# Upload to server
# Then on server:
pm2 restart veerangana-backend
```

## ✅ Testing Deployment

### 1. Check Services
```bash
# Backend status
pm2 status
curl http://localhost:3001/api/health

# Nginx status
systemctl status nginx
nginx -t

# DNS resolution
nslookup veerangana.com
```

### 2. Test Registration Flow
1. **Visit**: `https://veerangana.com`
2. **Register**: Fill out form
3. **Check CSV**: `cat /var/www/veerangana/server/registrations.csv`
4. **Admin Panel**: `https://veerangana.com/admin`
5. **Download CSV**: Should work from server

### 3. Monitor Logs
```bash
# Backend logs
pm2 logs veerangana-backend

# Nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# System logs
journalctl -u nginx -f
```

## 🔒 Security Hardening

### Firewall Setup
```bash
# Install UFW
apt install -y ufw

# Configure firewall
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw --force enable

# Check status
ufw status
```

### Additional Security
```bash
# Change SSH port (optional)
sed -i 's/#Port 22/Port 2222/' /etc/ssh/sshd_config
systemctl restart ssh

# Disable root login (after creating user)
sed -i 's/PermitRootLogin yes/PermitRootLogin no/' /etc/ssh/sshd_config
```

## 💾 Backup Strategy

### CSV Backup Script
```bash
# Create backup script
cat > /var/www/veerangana/backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/www/veerangana/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
cp /var/www/veerangana/server/registrations.csv $BACKUP_DIR/registrations_$DATE.csv
# Keep only last 30 days
find $BACKUP_DIR -name "*.csv" -mtime +30 -delete
EOF

chmod +x /var/www/veerangana/backup.sh

# Add to crontab (daily backup at 2 AM)
echo "0 2 * * * /var/www/veerangana/backup.sh" | crontab -
```

## 🎯 Cost Estimation

### GoDaddy VPS Pricing
- **Basic VPS**: $4.99-$19.99/month
- **Domain**: $12-$20/year
- **SSL**: Free (Let's Encrypt)

## 🆘 Troubleshooting

### Common Issues
1. **502 Bad Gateway**: Backend not running → Check `pm2 status`
2. **404 Errors**: Frontend not built → Check `/var/www/veerangana/frontend/`
3. **API Errors**: Wrong API URL → Check `VITE_API_URL`
4. **DNS Issues**: Domain not pointing → Check A records

### Quick Fixes
```bash
# Restart all services
pm2 restart all
systemctl restart nginx

# Check all logs
pm2 logs
tail -f /var/log/nginx/error.log
```

## 📞 Support Checklist

Before asking for help:
- [ ] Backend running (`pm2 status`)
- [ ] Nginx configuration valid (`nginx -t`)
- [ ] Domain pointing to server IP
- [ ] SSL certificate active
- [ ] CSV file writable permissions
- [ ] Firewall allowing HTTP/HTTPS

Your Mission Veerangana site will be live at `https://veerangana.com` with full server-side CSV storage!
