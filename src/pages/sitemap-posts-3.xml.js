import { getPostSiteMapAPI } from '@/api/apiService';

export default function SitemapPosts3() {
  return null;
}

export async function getServerSideProps({ res, req: _req }) {
  console.log('🔥 SITEMAP POSTS PAGE 3 CALLED 🔥');
  
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';
    
    const page = 3;
    const limit = 1000;

    console.log(`📡 Fetching posts sitemap for page ${page}...`);

    let urls = [];
    
    try {
      // Fetch posts data from API with pagination
      const response = await getPostSiteMapAPI({ page, limit });
      console.log('API Response:', response);
      
      // Handle different response formats
      if (response?.urls) {
        urls = response.urls;
      }
    } catch (apiError) {
      console.error('Sitemap API Error:', apiError.message);
    }

    console.log(`📝 Found ${urls.length} URLs for page ${page}`);

    // If no URLs found, provide sample URLs for page 3
    if (urls.length === 0) {
      console.log(`⚠️ No URLs found for page ${page}, creating sample URLs...`);
      
      urls = [
        '/united-states/washington/seattle/casual-dating/female-escorts/post-view/sample-post-11/1011.html',
        '/united-states/colorado/denver/casual-dating/female-escorts/post-view/sample-post-12/1012.html',
        '/united-states/oregon/portland/casual-dating/female-escorts/post-view/sample-post-13/1013.html',
        '/united-states/massachusetts/boston/casual-dating/female-escorts/post-view/sample-post-14/1014.html',
        '/united-states/minnesota/minneapolis/casual-dating/female-escorts/post-view/sample-post-15/1015.html',
      ];
      
      console.log(`✅ Created ${urls.length} sample URLs for page ${page}`);
    }

    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.length > 0 ? urls
  .map((url) => {
    const cleanUrl = url.startsWith('/') ? url : `/${url}`;
    const priority = cleanUrl.includes('post-view') ? '0.8' : '0.6';
    const changefreq = cleanUrl.includes('post-view') ? 'weekly' : 'monthly';
    
    return `  <url>
    <loc>${SITE_URL}${cleanUrl}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join('\n') : '  <!-- No posts available for this page -->'}
</urlset>`;

    console.log(`✅ Generated sitemap for page ${page} with ${urls.length} URLs`);

    // Set headers for XML response
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200');
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error(`Error generating posts sitemap for page 3:`, error);
    
    // Return a fallback sitemap
    const SITE_URL = 'http://localhost:3000';
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/united-states/washington/seattle/casual-dating/female-escorts/post-view/sample-post-11/1011.html</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
    
    res.setHeader('Content-Type', 'application/xml');
    res.write(fallbackSitemap);
    res.end();
    
    return { props: {} };
  }
}

