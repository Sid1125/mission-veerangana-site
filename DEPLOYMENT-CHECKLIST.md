# GoDaddy + Nginx Deployment Checklist

Quick checklist for deploying Mission Veerangana to GoDaddy with Nginx.

## ✅ Pre-Deployment (Local)

- [ ] Run `build-production.bat` to create production build
- [ ] Verify `dist/` folder created successfully  
- [ ] Ensure `server/` folder has all files
- [ ] Test locally that registration form works
- [ ] Test admin panel with password: `misision@veerangana@2025`

## 🏗️ GoDaddy Setup

- [ ] Purchase GoDaddy VPS (not shared hosting!)
- [ ] Choose Ubuntu 20.04 LTS
- [ ] Get server IP address and root credentials
- [ ] Purchase/configure domain name

## 🖥️ Server Setup

- [ ] Connect via SSH: `ssh root@your-server-ip`
- [ ] Upload `server-setup.sh` to server
- [ ] Run: `chmod +x server-setup.sh && ./server-setup.sh`
- [ ] Verify installations:
  ```bash
  node --version    # Should show v18+
  npm --version     # Should work
  nginx -version    # Should work
  pm2 --version     # Should work
  ```

## 📁 File Upload

Choose one method:

### Method A: FileZilla (Easiest)
- [ ] Download and install FileZilla
- [ ] Connect to server (Host: IP, User: root, Port: 22)
- [ ] Upload `dist/` contents → `/var/www/veerangana/frontend/`
- [ ] Upload `server/` folder → `/var/www/veerangana/server/`

### Method B: SCP Command
- [ ] Upload frontend: `scp -r ./dist/* root@your-ip:/var/www/veerangana/frontend/`
- [ ] Upload backend: `scp -r ./server/* root@your-ip:/var/www/veerangana/server/`

### Method C: Git (For updates)
- [ ] Push code to GitHub/GitLab
- [ ] On server: `git clone your-repo-url /var/www/veerangana`
- [ ] Move files to correct locations

## ⚡ Backend Setup

On server, run:
```bash
cd /var/www/veerangana/server
npm install
```

- [ ] Create PM2 ecosystem file (should be uploaded with server files)
- [ ] Start backend: `pm2 start ecosystem.config.js`
- [ ] Check status: `pm2 status` (should show "online")
- [ ] Save PM2 config: `pm2 save && pm2 startup`
- [ ] Test health: `curl http://localhost:3001/api/health`

## 🌐 Domain Configuration

In GoDaddy Domain Manager:
- [ ] Set A Record: `@` → Your server IP
- [ ] Set CNAME Record: `www` → `your-domain.com`
- [ ] Wait 15-30 minutes for DNS propagation
- [ ] Test: `nslookup your-domain.com` (should return server IP)

## 🔧 Nginx Configuration

- [ ] Nginx config should be created by setup script
- [ ] Test config: `nginx -t` (should show "ok")
- [ ] Reload Nginx: `systemctl reload nginx`
- [ ] Check status: `systemctl status nginx`

## 🔒 SSL Certificate (HTTPS)

- [ ] Install certificate: `certbot --nginx -d your-domain.com -d www.your-domain.com`
- [ ] Follow prompts (enter email, agree to terms)
- [ ] Test auto-renewal: `certbot renew --dry-run`

## 🧪 Testing

### Basic Tests
- [ ] Visit `https://your-domain.com` (should load website)
- [ ] Check console for errors (F12 → Console)
- [ ] Test registration form submission
- [ ] Check CSV file created: `ls -la /var/www/veerangana/server/registrations.csv`

### Registration Flow Test
- [ ] Fill out registration form
- [ ] Submit form (should show success message)
- [ ] Check backend logs: `pm2 logs veerangana-backend`
- [ ] Verify CSV entry: `tail /var/www/veerangana/server/registrations.csv`

### Admin Panel Test
- [ ] Visit `https://your-domain.com/admin`
- [ ] Enter password: `misision@veerangana@2025`
- [ ] Should show registrations table
- [ ] Test CSV download button
- [ ] Downloaded file should contain registrations

### API Tests
- [ ] Health check: `curl https://your-domain.com/health`
- [ ] API endpoint: `curl https://your-domain.com/api/health`

## 📊 Monitoring Setup

- [ ] Check PM2 status: `pm2 status`
- [ ] View logs: `pm2 logs veerangana-backend`
- [ ] Monitor Nginx: `tail -f /var/log/nginx/access.log`
- [ ] Check errors: `tail -f /var/log/nginx/error.log`

## 💾 Backup Verification

- [ ] Check backup script: `ls -la /var/www/veerangana/backup.sh`
- [ ] Test backup: `/var/www/veerangana/backup.sh`
- [ ] Verify cron job: `crontab -l` (should show backup schedule)

## 🔐 Security Checklist

- [ ] Firewall active: `ufw status` (should show "active")
- [ ] SSH port access only
- [ ] HTTP/HTTPS ports open
- [ ] SSL certificate working (green lock in browser)
- [ ] No server version in headers: `curl -I https://your-domain.com`

## 🚀 Go Live Checklist

- [ ] Website loads correctly
- [ ] Registration form works
- [ ] Phone number normalization working (+91 removed)
- [ ] Meaningful IDs generated correctly
- [ ] CSV file updates in real-time
- [ ] Admin panel accessible
- [ ] CSV download works
- [ ] SSL certificate active (HTTPS)
- [ ] Domain points to server
- [ ] Backend running stable
- [ ] Backups scheduled

## 📞 Troubleshooting

### Common Issues & Solutions

**502 Bad Gateway**
```bash
pm2 status                    # Check if backend running
pm2 restart veerangana-backend # Restart if needed
```

**404 Errors on Frontend**
```bash
ls -la /var/www/veerangana/frontend/  # Check files exist
nginx -t && systemctl reload nginx    # Reload Nginx
```

**API Not Working**
```bash
pm2 logs veerangana-backend   # Check backend logs
curl localhost:3001/api/health # Test locally
```

**Domain Not Loading**
```bash
nslookup your-domain.com      # Check DNS
systemctl status nginx        # Check Nginx
```

## 📝 Post-Deployment Notes

### Update Process
1. Build locally: `npm run build`
2. Upload `dist/` → `/var/www/veerangana/frontend/`
3. If backend changes: `pm2 restart veerangana-backend`

### Monitoring
- Check logs daily: `pm2 logs veerangana-backend`
- Monitor CSV file growth: `wc -l /var/www/veerangana/server/registrations.csv`
- Check SSL expiry: `certbot certificates`

### Maintenance
- Update packages monthly: `apt update && apt upgrade`
- Restart PM2 weekly: `pm2 restart all`
- Check disk space: `df -h`

## 🎯 Success Criteria

✅ **Mission Veerangana is successfully deployed when:**
- Website loads at `https://your-domain.com`
- Registration form submits successfully
- CSV file updates on server after registration
- Admin panel shows registrations
- CSV download works from server
- HTTPS (SSL) is active
- Phone numbers auto-normalize (remove +91)
- Registration IDs are meaningful format

**You're done! 🎉**

Your Mission Veerangana registration system is now live with server-side CSV storage!
