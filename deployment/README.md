# LocalXList Production Deployment

This directory contains the complete production build of the LocalXList application.

## 📁 Directory Structure

```
deployment/
├── .next/              # Next.js build output
├── public/             # Static assets including sitemaps
│   ├── sitemap.xml     # Main sitemap index
│   ├── sitemap-posts.xml
│   ├── sitemap-posts-1.xml to sitemap-posts-15.xml
│   ├── sitemap-pages.xml
│   ├── sitemap-categories.xml
│   ├── sitemap-partners.xml
│   └── robots.txt
├── package.json        # Dependencies
├── next.config.js      # Next.js configuration
├── app.js             # Production server
└── .env               # Environment variables
```

## 🚀 Deployment Instructions

### 1. Upload to Server
Upload the entire `deployment` folder to your production server.

### 2. Install Dependencies
```bash
cd deployment
npm install --production
```

### 3. Set Environment Variables
Update the `.env` file with production values:
```
NODE_ENV=production
NEXT_PUBLIC_NODE_ENV=production
PORT=3000
NEXT_PUBLIC_API_BASE_URL=https://api.localxlist.net
```

### 4. Start the Server
```bash
# Option 1: Direct start
node app.js

# Option 2: Using PM2 (recommended)
pm2 start app.js --name "localxlist"

# Option 3: Using npm
npm start
```

## 🗺️ Sitemap URLs

After deployment, these sitemaps will be available:

- Main Sitemap: https://yourdomain.com/sitemap.xml
- Posts Index: https://yourdomain.com/sitemap-posts.xml
- Individual Posts: https://yourdomain.com/sitemap-posts-1.xml to sitemap-posts-15.xml
- Pages: https://yourdomain.com/sitemap-pages.xml
- Categories: https://yourdomain.com/sitemap-categories.xml
- Partners: https://yourdomain.com/sitemap-partners.xml

## 🔍 SEO Configuration

The robots.txt file is configured to:
- Allow all search engines
- Reference all sitemap files
- Block private areas (/user-panel/, /api/)

## 📊 Monitoring

The app.js server includes logging:
- `debug.log` - General application logs
- `error.log` - Error logs

## 🔄 Updates

To update the deployment:
1. Run `npm run build` in the source directory
2. Run this deployment script again
3. Replace files on the server
4. Restart the application

Generated on: 2025-10-11T06:01:33.000Z
