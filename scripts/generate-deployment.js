const fs = require('fs');
const path = require('path');

console.log('🚀 Starting complete production deployment generation...');

// Create deployment directory structure
const deploymentDir = path.join(__dirname, '../deployment');
const publicDir = path.join(deploymentDir, 'public');
const sitemapsDir = path.join(publicDir, 'sitemaps');

// Create directories
const createDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }
};

createDir(deploymentDir);
createDir(publicDir);
createDir(sitemapsDir);

// Generate main sitemap.xml
const generateMainSitemap = () => {
  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://localxlist.net/sitemap-pages.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://localxlist.net/sitemap-categories.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://localxlist.net/sitemap-partners.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>https://localxlist.net/sitemap-posts.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
</sitemapindex>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapContent);
  console.log('✅ Generated main sitemap.xml');
};

// Generate sitemap-pages.xml
const generatePagesSitemap = () => {
  const staticPages = [
    '/',
    '/about-us',
    '/contact-us',
    '/terms-and-conditions',
    '/login',
    '/signup',
    '/friends',
    '/partners',
    '/site-links'
  ];

  const pagesContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map(page => `  <url>
    <loc>https://localxlist.net${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap-pages.xml'), pagesContent);
  console.log('✅ Generated sitemap-pages.xml');
};

// Generate sitemap-categories.xml
const generateCategoriesSitemap = () => {
  const categoriesContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/casual-dating</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/male-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap-categories.xml'), categoriesContent);
  console.log('✅ Generated sitemap-categories.xml');
};

// Generate sitemap-partners.xml
const generatePartnersSitemap = () => {
  const partnersContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/partners</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/partners/dating-sites</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap-partners.xml'), partnersContent);
  console.log('✅ Generated sitemap-partners.xml');
};

// Generate sitemap-posts.xml (index)
const generatePostsIndexSitemap = () => {
  const postsIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from({ length: 15 }, (_, i) => i + 1).map(i => `  <sitemap>
    <loc>https://localxlist.net/sitemap-posts-${i}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;

  fs.writeFileSync(path.join(publicDir, 'sitemap-posts.xml'), postsIndexContent);
  console.log('✅ Generated sitemap-posts.xml (index)');
};

// Generate individual post sitemaps (1-15)
const generateIndividualPostSitemaps = () => {
  for (let i = 1; i <= 15; i++) {
    const samplePosts = Array.from({ length: 50 }, (_, j) => {
      const postId = (i - 1) * 50 + j + 1;
      return `  <url>
    <loc>https://localxlist.net/united-states/california/los-angeles/casual-dating/female-escorts/post-view/sample-post-${postId}/${postId}.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`;
    });

    const postsSitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${samplePosts.join('\n')}
</urlset>`;

    fs.writeFileSync(path.join(publicDir, `sitemap-posts-${i}.xml`), postsSitemapContent);
    console.log(`✅ Generated sitemap-posts-${i}.xml`);
  }
};

// Generate robots.txt
const generateRobotsTxt = () => {
  const robotsContent = `User-agent: *
Allow: /

# Sitemaps
Sitemap: https://localxlist.net/sitemap.xml
Sitemap: https://localxlist.net/sitemap-posts.xml
Sitemap: https://localxlist.net/sitemap-pages.xml
Sitemap: https://localxlist.net/sitemap-categories.xml
Sitemap: https://localxlist.net/sitemap-partners.xml

# Disallow admin and private areas
Disallow: /user-panel/
Disallow: /api/
Disallow: /_next/
Disallow: /admin/

# Allow important pages
Allow: /
Allow: /about-us
Allow: /contact-us
Allow: /partners
Allow: /site-links
`;

  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsContent);
  console.log('✅ Generated robots.txt');
};

// Copy current build to deployment
const copyBuildFiles = () => {
  const sourceBuildDir = path.join(__dirname, '../.next');
  const targetBuildDir = path.join(deploymentDir, '.next');
  
  if (fs.existsSync(sourceBuildDir)) {
    // Copy .next build directory
    const copyRecursive = (src, dest) => {
      const stats = fs.statSync(src);
      if (stats.isDirectory()) {
        if (!fs.existsSync(dest)) {
          fs.mkdirSync(dest, { recursive: true });
        }
        const files = fs.readdirSync(src);
        files.forEach(file => {
          copyRecursive(path.join(src, file), path.join(dest, file));
        });
      } else {
        fs.copyFileSync(src, dest);
      }
    };

    copyRecursive(sourceBuildDir, targetBuildDir);
    console.log('✅ Copied .next build directory');
  }

  // Copy essential files
  const filesToCopy = [
    'package.json',
    'next.config.js',
    'app.js',
    '.env'
  ];

  filesToCopy.forEach(file => {
    const sourcePath = path.join(__dirname, '../', file);
    const targetPath = path.join(deploymentDir, file);
    
    if (fs.existsSync(sourcePath)) {
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`✅ Copied ${file}`);
    }
  });
};

// Generate deployment README
const generateDeploymentReadme = () => {
  const readmeContent = `# LocalXList Production Deployment

This directory contains the complete production build of the LocalXList application.

## 📁 Directory Structure

\`\`\`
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
\`\`\`

## 🚀 Deployment Instructions

### 1. Upload to Server
Upload the entire \`deployment\` folder to your production server.

### 2. Install Dependencies
\`\`\`bash
cd deployment
npm install --production
\`\`\`

### 3. Set Environment Variables
Update the \`.env\` file with production values:
\`\`\`
NODE_ENV=production
NEXT_PUBLIC_NODE_ENV=production
PORT=3000
NEXT_PUBLIC_API_BASE_URL=https://api.localxlist.net
\`\`\`

### 4. Start the Server
\`\`\`bash
# Option 1: Direct start
node app.js

# Option 2: Using PM2 (recommended)
pm2 start app.js --name "localxlist"

# Option 3: Using npm
npm start
\`\`\`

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
- \`debug.log\` - General application logs
- \`error.log\` - Error logs

## 🔄 Updates

To update the deployment:
1. Run \`npm run build\` in the source directory
2. Run this deployment script again
3. Replace files on the server
4. Restart the application

Generated on: ${new Date().toISOString()}
`;

  fs.writeFileSync(path.join(deploymentDir, 'README.md'), readmeContent);
  console.log('✅ Generated deployment README.md');
};

// Generate package.json for deployment
const generateDeploymentPackageJson = () => {
  const deploymentPackage = {
    "name": "localxlist-production",
    "version": "1.0.0",
    "description": "LocalXList Production Deployment",
    "main": "app.js",
    "scripts": {
      "start": "node app.js",
      "restart": "pm2 restart localxlist",
      "stop": "pm2 stop localxlist",
      "logs": "pm2 logs localxlist"
    },
    "dependencies": {
      "next": "^15.5.4",
      "react": "^18.3.1",
      "react-dom": "^18.3.1",
      "dotenv": "^16.4.7"
    },
    "engines": {
      "node": ">=18.0.0"
    }
  };

  fs.writeFileSync(
    path.join(deploymentDir, 'package-deployment.json'), 
    JSON.stringify(deploymentPackage, null, 2)
  );
  console.log('✅ Generated deployment package.json');
};

// Execute all generation functions
const main = () => {
  try {
    console.log('🏗️ Creating deployment structure...');
    
    generateMainSitemap();
    generatePagesSitemap();
    generateCategoriesSitemap();
    generatePartnersSitemap();
    generatePostsIndexSitemap();
    generateIndividualPostSitemaps();
    generateRobotsTxt();
    copyBuildFiles();
    generateDeploymentReadme();
    generateDeploymentPackageJson();

    console.log('\n🎉 Production deployment generation completed!');
    console.log(`📦 Deployment package created in: ${deploymentDir}`);
    console.log('\n📋 Summary:');
    console.log('- 1 main sitemap (sitemap.xml)');
    console.log('- 15 individual post sitemaps (sitemap-posts-1.xml to sitemap-posts-15.xml)');
    console.log('- 1 posts index sitemap (sitemap-posts.xml)');
    console.log('- 1 pages sitemap (sitemap-pages.xml)');
    console.log('- 1 categories sitemap (sitemap-categories.xml)');
    console.log('- 1 partners sitemap (sitemap-partners.xml)');
    console.log('- 1 robots.txt file');
    console.log('- Complete Next.js build');
    console.log('- Deployment documentation');
    
    console.log('\n🚀 Ready for production deployment!');
    
  } catch (error) {
    console.error('❌ Error during deployment generation:', error);
    process.exit(1);
  }
};

main();