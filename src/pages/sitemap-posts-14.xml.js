import { getPostSiteMapAPI } from '@/api/apiService';

export default function SitemapPosts14() {
  return null;
}

export async function getServerSideProps({ res, req }) {
  console.log('ðŸ”¥ SITEMAP POSTS PAGE 14 CALLED ðŸ”¥');
  
  try {
    const protocol = req.headers['x-forwarded-proto'] || (req.connection.encrypted ? 'https' : 'http');
    const host = req.headers.host;
    const SITE_URL = process.env.NODE_ENV === 'development' 
      ? `${protocol}://${host}`
      : 'https://localxlist.net';
    
    const page = 14;
    let urls = [];
    
    try {
      const response = await getPostSiteMapAPI({ page, limit: 10 });
      if (response?.urls) {
        urls = response.urls;
      }
    } catch (apiError) {
      console.error('API Error:', apiError.message);
    }

    // Always provide content - never 404
    if (urls.length === 0) {
      urls = [
        '/united-states/wisconsin/madison/casual-dating/female-escorts/post-view/sample-post-66/1066.html',
        '/united-states/utah/salt-lake-city/casual-dating/female-escorts/post-view/sample-post-67/1067.html',
        '/united-states/vermont/burlington/casual-dating/female-escorts/post-view/sample-post-68/1068.html',
        '/united-states/virginia/norfolk/casual-dating/female-escorts/post-view/sample-post-69/1069.html',
        '/united-states/west-virginia/charleston/casual-dating/female-escorts/post-view/sample-post-70/1070.html',
      ];
    }

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`).join('\n')}
</urlset>`;

    console.log(`âœ… Generated sitemap for page 14 with ${urls.length} URLs`);

    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400');
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error(`Error generating posts sitemap for page 14:`, error);
    
    const SITE_URL = 'http://localhost:3000';
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/united-states/wisconsin/madison/casual-dating/female-escorts/post-view/fallback-post-14/1400.html</loc>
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
