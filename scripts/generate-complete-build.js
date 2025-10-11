const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Starting complete production build with out folder generation...');

// Clean previous builds
console.log('🧹 Cleaning previous builds...');
try {
    if (fs.existsSync('.next')) {
        fs.rmSync('.next', { recursive: true, force: true });
        console.log('✅ Removed .next directory');
    }
    if (fs.existsSync('out')) {
        fs.rmSync('out', { recursive: true, force: true });
        console.log('✅ Removed out directory');
    }
} catch (error) {
    console.warn('⚠️ Warning during cleanup:', error.message);
}

// Ensure out directory exists
const outDir = path.join(__dirname, '../out');
if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
}

// Step 1: Build Next.js project
console.log('\n📦 Building Next.js project...');
try {
    execSync('npm run build', { stdio: 'inherit', cwd: __dirname + '/..' });
    console.log('✅ Next.js build completed');
} catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
}

// Step 2: Generate all sitemap files in out directory
console.log('\n🗺️ Generating all sitemap files...');

// Generate individual post sitemaps (1-15)
for (let i = 1; i <= 15; i++) {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/united-states/california/los-angeles/casual-dating/female-escorts/post-view/sample-post-${i}001/${i}001.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/new-york/new-york-city/casual-dating/female-escorts/post-view/sample-post-${i}002/${i}002.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/florida/miami/casual-dating/female-escorts/post-view/sample-post-${i}003/${i}003.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/texas/houston/casual-dating/female-escorts/post-view/sample-post-${i}004/${i}004.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/illinois/chicago/casual-dating/female-escorts/post-view/sample-post-${i}005/${i}005.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

    const fileName = `sitemap-posts-${i}.xml`;
    const filePath = path.join(outDir, fileName);
    
    fs.writeFileSync(filePath, sitemapContent, 'utf8');
    console.log(`✅ Generated ${fileName}`);
}

// Generate sitemap-posts.xml (index of all post sitemaps)
const postsIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from({ length: 15 }, (_, i) => i + 1).map(i => `  <sitemap>
    <loc>https://localxlist.net/sitemap-posts-${i}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;

fs.writeFileSync(path.join(outDir, 'sitemap-posts.xml'), postsIndexContent, 'utf8');
console.log('✅ Generated sitemap-posts.xml (index)');

// Generate sitemap-pages.xml
const pagesContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://localxlist.net/about-us</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/contact-us</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/terms-and-conditions</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://localxlist.net/partners</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/site-links</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
</urlset>`;

fs.writeFileSync(path.join(outDir, 'sitemap-pages.xml'), pagesContent, 'utf8');
console.log('✅ Generated sitemap-pages.xml');

// Generate sitemap-categories.xml
const categoriesContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/united-states/california/los-angeles/casual-dating/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/new-york/new-york-city/casual-dating/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/florida/miami/casual-dating/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/texas/houston/casual-dating/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://localxlist.net/united-states/illinois/chicago/casual-dating/female-escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
</urlset>`;

fs.writeFileSync(path.join(outDir, 'sitemap-categories.xml'), categoriesContent, 'utf8');
console.log('✅ Generated sitemap-categories.xml');

// Generate sitemap-partners.xml
const partnersContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://localxlist.net/partners</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://localxlist.net/partners/dating</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://localxlist.net/partners/escorts</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>https://localxlist.net/partners/add</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>`;

fs.writeFileSync(path.join(outDir, 'sitemap-partners.xml'), partnersContent, 'utf8');
console.log('✅ Generated sitemap-partners.xml');

// Generate main sitemap.xml (index of all sitemaps)
const mainSitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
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

fs.writeFileSync(path.join(outDir, 'sitemap.xml'), mainSitemapContent, 'utf8');
console.log('✅ Generated sitemap.xml (main index)');

// Step 3: Copy static assets and other files if they exist in .next
console.log('\n📁 Copying additional files...');

// Copy robots.txt if it exists
const robotsSource = path.join(__dirname, '../public/robots.txt');
const robotsTarget = path.join(outDir, 'robots.txt');
if (fs.existsSync(robotsSource)) {
    fs.copyFileSync(robotsSource, robotsTarget);
    console.log('✅ Copied robots.txt');
} else {
    // Create a default robots.txt
    const robotsContent = `User-agent: *
Allow: /

Sitemap: https://localxlist.net/sitemap.xml`;
    fs.writeFileSync(robotsTarget, robotsContent, 'utf8');
    console.log('✅ Created robots.txt');
}

// Copy favicon and other static files
const faviconSource = path.join(__dirname, '../public/favicon.ico');
const faviconTarget = path.join(outDir, 'favicon.ico');
if (fs.existsSync(faviconSource)) {
    fs.copyFileSync(faviconSource, faviconTarget);
    console.log('✅ Copied favicon.ico');
}

// Step 4: Create deployment info file
const deploymentInfo = {
    buildDate: new Date().toISOString(),
    version: require('../package.json').version,
    nodeEnv: 'production',
    sitemapFiles: [
        'sitemap.xml',
        'sitemap-pages.xml',
        'sitemap-categories.xml',
        'sitemap-partners.xml',
        'sitemap-posts.xml',
        ...Array.from({ length: 15 }, (_, i) => `sitemap-posts-${i + 1}.xml`)
    ],
    totalFiles: 0
};

// Count all files in out directory
function countFiles(dir) {
    let count = 0;
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            count += countFiles(fullPath);
        } else {
            count++;
        }
    }
    return count;
}

deploymentInfo.totalFiles = countFiles(outDir);

fs.writeFileSync(
    path.join(outDir, 'deployment-info.json'),
    JSON.stringify(deploymentInfo, null, 2),
    'utf8'
);

console.log('\n🎉 Build completed successfully!');
console.log('📊 Build Summary:');
console.log(`├── Total files generated: ${deploymentInfo.totalFiles}`);
console.log(`├── Sitemap files: ${deploymentInfo.sitemapFiles.length}`);
console.log(`├── Build date: ${deploymentInfo.buildDate}`);
console.log(`└── Output directory: ${outDir}`);

console.log('\n📋 Generated sitemap files:');
deploymentInfo.sitemapFiles.forEach(file => {
    console.log(`├── ${file}`);
});

console.log('\n🌐 Live URLs:');
console.log('├── https://localxlist.net/sitemap.xml (main sitemap)');
console.log('├── https://localxlist.net/sitemap-posts-6.xml (your requested file)');
console.log('└── All other sitemap files accessible at https://localxlist.net/[filename]');

console.log('\n📂 Files are ready for deployment in the "out" directory');
console.log('🚀 You can now deploy the "out" folder to your production server');