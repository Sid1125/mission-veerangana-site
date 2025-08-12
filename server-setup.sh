#!/bin/bash
# Mission Veerangana Server Setup Script for Ubuntu
# Run this on your GoDaddy VPS after connecting via SSH

set -e  # Exit on any error

echo "🚀 Setting up Mission Veerangana Server..."
echo "========================================"

# Update system
echo "📦 Updating system packages..."
apt update && apt upgrade -y

# Install Node.js 18
echo "⚡ Installing Node.js 18..."
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install Nginx
echo "🌐 Installing Nginx..."
apt install -y nginx

# Install PM2 globally
echo "📋 Installing PM2 Process Manager..."
npm install -g pm2

# Install other utilities
echo "🔧 Installing utilities..."
apt install -y git ufw certbot python3-certbot-nginx

# Create application directory
echo "📁 Creating application directories..."
mkdir -p /var/www/veerangana/frontend
mkdir -p /var/www/veerangana/server

# Set permissions
chown -R www-data:www-data /var/www/veerangana
chmod -R 755 /var/www/veerangana

# Configure firewall
echo "🔒 Configuring firewall..."
ufw default deny incoming
ufw default allow outgoing
ufw allow ssh
ufw allow 'Nginx Full'
ufw --force enable

# Create Nginx configuration
echo "⚙️ Creating Nginx configuration..."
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

# Enable site and remove default
ln -sf /etc/nginx/sites-available/veerangana /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
nginx -t

# Start and enable services
systemctl enable nginx
systemctl start nginx

# Create backup script
echo "💾 Creating backup script..."
cat > /var/www/veerangana/backup.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/var/www/veerangana/backups"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
if [ -f "/var/www/veerangana/server/registrations.csv" ]; then
    cp /var/www/veerangana/server/registrations.csv $BACKUP_DIR/registrations_$DATE.csv
    echo "Backup created: registrations_$DATE.csv"
fi
# Keep only last 30 days
find $BACKUP_DIR -name "*.csv" -mtime +30 -delete
EOF

chmod +x /var/www/veerangana/backup.sh

# Setup daily backup at 2 AM
echo "0 2 * * * /var/www/veerangana/backup.sh" | crontab -

echo ""
echo "✅ Server setup completed!"
echo "========================================"
echo ""
echo "📋 Next Steps:"
echo "1. Upload your frontend files to: /var/www/veerangana/frontend/"
echo "2. Upload your backend files to: /var/www/veerangana/server/"
echo "3. Point your domain to this server's IP address"
echo "4. Run SSL setup: certbot --nginx -d veerangana.com -d www.veerangana.com"
echo ""
echo "📊 System Information:"
echo "Node.js version: $(node --version)"
echo "NPM version: $(npm --version)"
echo "Nginx version: $(nginx -version 2>&1)"
echo "Server IP: $(curl -s ifconfig.me)"
echo ""
echo "📁 Application directories created:"
echo "- Frontend: /var/www/veerangana/frontend/"
echo "- Backend: /var/www/veerangana/server/"
echo "- Backups: /var/www/veerangana/backups/"
echo ""
echo "🔧 Useful commands:"
echo "pm2 status          - Check backend status"
echo "nginx -t            - Test Nginx config"
echo "systemctl status nginx - Check Nginx status"
echo "tail -f /var/log/nginx/error.log - View errors"
echo ""
echo "Upload your files and then run:"
echo "cd /var/www/veerangana/server && npm install && pm2 start ecosystem.config.js"
