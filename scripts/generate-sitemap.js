const fs = require('fs');
const path = require('path');
const axios = require('axios');

// Load environment variables from .env file
require('dotenv').config();

// Your site's domain
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';

// API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URI || 'https://api.localxlist.net';

// Static pages that should be included in sitemap
const staticPages = [
  '/',
  '/about-us/',
  '/contact-us/',
  '/terms-and-conditions/',
  '/login/',
  '/signup/',
  '/friends/',
  '/site-links/',
  '/partners/',
  '/partners/add/',
  '/user-panel/',
  '/user-panel/profile/',
  '/user-panel/post/all/',
  '/user-panel/recharge-balance/',
];

// Maximum URLs per sitemap file (Google recommends max 50,000)
const MAX_URLS_PER_SITEMAP = 50000;

// Helper function to generate API key
function generateApiKey() {
  const timestamp = Math.floor(Date.now() / 1000);
  const apiKeyBase = process.env.NEXT_PUBLIC_X_API_KEY || 'default-api-key';
  const combinedKey = `${apiKeyBase}:${timestamp}`;
  
  // Use Base64 encoding
  return Buffer.from(combinedKey).toString('base64');
}

// Create axios instance for API calls
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'x-api-key': generateApiKey(),
    'Origin': SITE_URL
  }
});

// Generate static pages sitemap
function generateStaticSitemap() {
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map(page => `  <url>
    <loc>${SITE_URL}${page}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

  return sitemap;
}

// Generate categories sitemap
async function generateCategoriesSitemap() {
  try {
    console.log('📡 Fetching categories data...');
    
    // Get countries first
    const countriesResponse = await apiClient.get('/api/v1/home/countriesV2');
    const countries = countriesResponse?.data?.data || [];
    
    let categoryUrls = [];
    
    for (const country of countries) {
      if (country.cities && country.cities.length > 0) {
        for (const city of country.cities) {
          if (city.subcities && city.subcities.length > 0) {
            for (const subCity of city.subcities) {
              try {
                // Get categories for this location
                const categoriesResponse = await apiClient.get(
                  `/api/v1/categories/all/${country.slug}/${city.slug}/${subCity.slug}`
                );
                const categories = categoriesResponse?.data?.data || [];
                
                // Add category list page URL
                categoryUrls.push({
                  loc: `${SITE_URL}/s/${country.slug}/${city.slug}/${subCity.slug}`,
                  lastmod: new Date().toISOString().split('T')[0],
                  changefreq: 'monthly',
                  priority: '0.6'
                });
                
                // Add individual category URLs
                for (const category of categories) {
                  if (category.subCategories && category.subCategories.length > 0) {
                    for (const subCategory of category.subCategories) {
                      categoryUrls.push({
                        loc: `${SITE_URL}/p/${country.slug}/${city.slug}/${subCity.slug}/categories/${category.slug}/${subCategory.slug}/post-list`,
                        lastmod: new Date().toISOString().split('T')[0],
                        changefreq: 'monthly',
                        priority: '0.6'
                      });
                    }
                  }
                }
              } catch (error) {
                console.warn(`⚠️ Failed to fetch categories for ${country.slug}/${city.slug}/${subCity.slug}:`, error.message);
              }
            }
          }
        }
      }
    }
    
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${categoryUrls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

    console.log(`✅ Generated categories sitemap with ${categoryUrls.length} URLs`);
    return sitemap;
    
  } catch (error) {
    console.error('❌ Error generating categories sitemap:', error.message);
    console.log('🔄 Creating fallback categories sitemap with static pages...');
    
    // Create a fallback with some common category paths
    const fallbackUrls = [
      { loc: `${SITE_URL}/s/united-states/new-york/new-york-city`, changefreq: 'monthly', priority: '0.6' },
      { loc: `${SITE_URL}/s/united-states/california/los-angeles`, changefreq: 'monthly', priority: '0.6' },
      { loc: `${SITE_URL}/s/united-states/florida/miami`, changefreq: 'monthly', priority: '0.6' }
    ];
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${fallbackUrls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
  }
}

// Generate posts sitemaps (split into multiple files if needed)
async function generatePostsSitemaps() {
  try {
    console.log('📡 Fetching posts data...');
    
    let allPostUrls = [];
    let page = 1;
    let hasMore = true;
    
    while (hasMore) {
      try {
        const postsResponse = await apiClient.get('/api/v1/posts/all', {
          params: {
            page: page,
            limit: 1000, // Fetch in batches
            status: 'active' // Only active posts
          }
        });
        
        const posts = postsResponse?.data?.data?.posts || [];
        const totalPages = postsResponse?.data?.data?.totalPages || 1;
        
        if (posts.length === 0) {
          hasMore = false;
          break;
        }
        
        for (const post of posts) {
          if (post.slug && post.id && post.country && post.city && post.subCity && post.category && post.subCategory) {
            allPostUrls.push({
              loc: `${SITE_URL}/${post.country.slug}/${post.city.slug}/${post.subCity.slug}/${post.category.slug}/${post.subCategory.slug}/post-view/${post.slug}/${post.id}.html`,
              lastmod: post.updatedAt || new Date().toISOString(),
              changefreq: 'weekly',
              priority: '0.7'
            });
          }
        }
        
        hasMore = page < totalPages;
        page++;
        
      } catch (error) {
        console.warn(`⚠️ Failed to fetch posts page ${page}:`, error.message);
        hasMore = false;
      }
    }
    
    // Split posts into multiple sitemaps if needed
    const postSitemaps = [];
    const chunks = [];
    
    for (let i = 0; i < allPostUrls.length; i += MAX_URLS_PER_SITEMAP) {
      chunks.push(allPostUrls.slice(i, i + MAX_URLS_PER_SITEMAP));
    }
    
    chunks.forEach((chunk, index) => {
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${chunk.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
      
      postSitemaps.push({
        filename: `sitemap-posts-${index + 1}.xml`,
        content: sitemap,
        urlCount: chunk.length
      });
    });
    
    console.log(`✅ Generated ${postSitemaps.length} post sitemap(s) with total ${allPostUrls.length} URLs`);
    return postSitemaps;
    
  } catch (error) {
    console.error('❌ Error generating posts sitemaps:', error.message);
    return [{
      filename: 'sitemap-posts-1.xml',
      content: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
</urlset>`,
      urlCount: 0
    }];
  }
}

// Generate partners sitemap
function generatePartnersSitemap() {
  // Basic partners sitemap - can be enhanced with actual partner data
  const partnerUrls = [
    { loc: `${SITE_URL}/partners/`, changefreq: 'daily', priority: '0.8' },
    { loc: `${SITE_URL}/partners/add/`, changefreq: 'weekly', priority: '0.7' }
  ];
  
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${partnerUrls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return sitemap;
}

// Generate posts sitemap index
function generatePostsSitemapIndex(postSitemaps) {
  const postIndexEntries = postSitemaps.map(ps => `  <sitemap>
    <loc>${SITE_URL}/${ps.filename}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`);
  
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${postIndexEntries.join('\n')}
</sitemapindex>`;

  return sitemapIndex;
}

// Generate sitemap index that matches localxlist.net format
function generateSitemapIndex(postSitemaps) {
  // Create the sitemap entries in the same order as localxlist.net
  const sitemapEntries = [
    'sitemap-pages.xml',
    'sitemap-categories.xml', 
    'sitemap-partners.xml',
    'sitemap-posts.xml', // Add the posts index
    ...postSitemaps.map(ps => ps.filename)
  ];
  
  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.map(filename => {
  // Add lastmod only for post sitemaps (matches localxlist.net format)
  const isPostSitemap = filename.startsWith('sitemap-posts-');
  return `  <sitemap>
    <loc>${SITE_URL}/${filename}</loc>${isPostSitemap ? `
    <lastmod>${new Date().toISOString()}</lastmod>` : ''}
  </sitemap>`;
}).join('\n')}
</sitemapindex>`;

  return sitemapIndex;
}

// Main function to generate all sitemaps
async function generateAllSitemaps() {
  try {
    console.log('🚀 Starting sitemap generation...');
    
    // Write to out directory after Next.js export
    const outDir = path.join(__dirname, '..', 'out');
    
    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }
    
    // Generate static pages sitemap (rename to match localxlist.net)
    console.log('📄 Generating pages sitemap...');
    const staticSitemap = generateStaticSitemap();
    fs.writeFileSync(path.join(outDir, 'sitemap-pages.xml'), staticSitemap);
    
    // Generate categories sitemap
    console.log('📂 Generating categories sitemap...');
    const categoriesSitemap = await generateCategoriesSitemap();
    fs.writeFileSync(path.join(outDir, 'sitemap-categories.xml'), categoriesSitemap);
    
    // Generate partners sitemap (placeholder for now)
    console.log('🤝 Generating partners sitemap...');
    const partnersSitemap = generatePartnersSitemap();
    fs.writeFileSync(path.join(outDir, 'sitemap-partners.xml'), partnersSitemap);
    
    // Generate posts sitemaps
    console.log('📝 Generating posts sitemaps...');
    const postSitemaps = await generatePostsSitemaps();
    
    postSitemaps.forEach(ps => {
      fs.writeFileSync(path.join(outDir, ps.filename), ps.content);
      console.log(`✅ Generated ${ps.filename} with ${ps.urlCount} URLs`);
    });
    
    // Generate sitemap-posts.xml (index of all post sitemaps)
    console.log('📋 Generating posts sitemap index...');
    const postsSitemapIndex = generatePostsSitemapIndex(postSitemaps);
    fs.writeFileSync(path.join(outDir, 'sitemap-posts.xml'), postsSitemapIndex);
    console.log(`✅ Generated sitemap-posts.xml with ${postSitemaps.length} post sitemap entries`);
    
    // Generate sitemap index
    console.log('📋 Generating main sitemap index...');
    const sitemapIndex = generateSitemapIndex(postSitemaps);
    
    // Create main sitemap.xml (matches localxlist.net format)
    fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapIndex);
    
    console.log('🎉 All sitemaps generated successfully!');
    console.log(`📍 Sitemaps available at:`);
    console.log(`   - ${SITE_URL}/sitemap.xml (main sitemap index)`);
    console.log(`   - ${SITE_URL}/sitemap-pages.xml (static pages)`);
    console.log(`   - ${SITE_URL}/sitemap-categories.xml (categories)`);
    console.log(`   - ${SITE_URL}/sitemap-partners.xml (partners)`);
    if (postSitemaps.length > 0) {
      console.log(`   - ${SITE_URL}/sitemap-posts-*.xml (${postSitemaps.length} post sitemaps)`);
    }
    console.log(`📂 Files created in 'out' directory for static deployment`);
    
  } catch (error) {
    console.error('❌ Error generating sitemaps:', error);
    process.exit(1);
  }
}

// Run the sitemap generation
generateAllSitemaps();