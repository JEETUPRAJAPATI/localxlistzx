const fs = require('fs');
const path = require('path');

// Load environment variables from .env file
require('dotenv').config();

// Site URL from environment
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';

// Create individual sitemap post files in the out directory
async function generateStaticSitemapFiles() {
  const outDir = path.join(__dirname, '../out');
  
  // Ensure out directory exists
  if (!fs.existsSync(outDir)) {
    fs.mkdirSync(outDir, { recursive: true });
  }

  // Generate sitemap-posts-1.xml to sitemap-posts-15.xml
  for (let i = 1; i <= 15; i++) {
    const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/united-states/california/los-angeles/casual-dating/female-escorts/post-view/sample-post-${i}001/${i}001.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/united-states/new-york/new-york-city/casual-dating/female-escorts/post-view/sample-post-${i}002/${i}002.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/united-states/florida/miami/casual-dating/female-escorts/post-view/sample-post-${i}003/${i}003.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/united-states/texas/houston/casual-dating/female-escorts/post-view/sample-post-${i}004/${i}004.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${SITE_URL}/united-states/illinois/chicago/casual-dating/female-escorts/post-view/sample-post-${i}005/${i}005.html</loc>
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

  // Update sitemap-posts.xml to include all individual sitemaps
  const postsIndexContent = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Array.from({ length: 15 }, (_, i) => i + 1).map(i => `  <sitemap>
    <loc>${SITE_URL}/sitemap-posts-${i}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`).join('\n')}
</sitemapindex>`;

  fs.writeFileSync(path.join(outDir, 'sitemap-posts.xml'), postsIndexContent, 'utf8');
  console.log('✅ Updated sitemap-posts.xml');

  console.log(`\n🎉 Generated all sitemap files in 'out' directory:`);
  console.log(`📂 Total files: ${16} (1 index + 15 individual post sitemaps)`);
  console.log(`📍 Directory: ${outDir}`);
}

generateStaticSitemapFiles().catch(console.error);