# Deploying Mission Veerangana to Render (FREE)

This guide will help you deploy your Veerangana campaign site to Render for **FREE**.

## Prerequisites

1. ✅ Your code is ready (we just completed this!)
2. 🆔 GitHub account (for code hosting)
3. 🆔 Render account (for deployment) - **FREE**

## Step 1: Push to GitHub

1. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Repository name: `mission-veerangana-site`
   - Make it **Public** (required for free tier)
   - Don't initialize with README (we already have one)
   - Click "Create repository"

2. **Connect your local code to GitHub:**
   ```bash
   # Replace YOUR_USERNAME with your actual GitHub username
   git remote add origin https://github.com/YOUR_USERNAME/mission-veerangana-site.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy on Render

1. **Sign up for Render (FREE):**
   - Go to https://render.com/
   - Sign up with your GitHub account

2. **Deploy Backend API:**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository: `mission-veerangana-site`
   - Configure:
     - **Name:** `veerangana-backend`
     - **Root Directory:** `server`
     - **Environment:** `Node`
     - **Build Command:** `npm install`
     - **Start Command:** `node server.js`
   - Click "Deploy Web Service"

3. **Deploy Frontend:**
   - Click "New +" → "Static Site"
   - Connect the same GitHub repository
   - Configure:
     - **Name:** `veerangana-frontend`
     - **Build Command:** `npm install && npm run build`
     - **Publish Directory:** `dist`
   - **Environment Variables:**
     - `VITE_API_URL`: `https://veerangana-backend.onrender.com/api`
   - Click "Create Static Site"

## Step 3: Update Frontend Configuration

After backend is deployed, you'll get a URL like:
`https://veerangana-backend.onrender.com`

Update your frontend's environment variable:
- Go to your frontend service in Render dashboard
- Settings → Environment
- Update `VITE_API_URL` to: `https://YOUR-BACKEND-URL.onrender.com/api`

## Step 4: Test Your Site

1. **Backend API:** `https://veerangana-backend.onrender.com/api/health`
2. **Frontend Site:** `https://veerangana-frontend.onrender.com`

## What's Included (FREE):

✅ **750 hours/month** for web services (enough for your campaign)  
✅ **Unlimited bandwidth** for static sites  
✅ **Automatic HTTPS** certificates  
✅ **Auto-deploy** from GitHub (when you push changes)  
✅ **Custom domain** support  

## Important Notes:

⚠️ **Free tier limitations:**
- Services "spin down" after 15 minutes of inactivity
- First request after inactivity takes 30 seconds to wake up
- Perfect for campaign sites with moderate traffic

💡 **For production:**
- If you expect high traffic, upgrade to paid tier ($7/month per service)
- Free tier is perfect for campaign testing and moderate use

## Costs:
- **FREE for your campaign** (750 hours = ~31 days of continuous operation)
- Only pay if you exceed the free tier limits

## Next Steps After Deployment:

1. **Test registration form** on your live site
2. **Access admin panel** at `https://your-frontend.onrender.com/admin`
3. **Share your live site URL** for registrations!

## Need Help?

If you run into any issues during deployment, the error is usually:
1. Wrong environment variable URLs
2. Build command not finding the right directory
3. GitHub repository not properly connected

Your site should be live and collecting registrations within 10-15 minutes of following these steps!
