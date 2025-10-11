import { getCategoriesSiteMapAPI } from '@/api/apiService';

export default function SitemapCategories() {
  // Empty component (XML handled in getServerSideProps)
}

export async function getServerSideProps({ res, req: _req }) {
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';
    
    // Fetch categories data from API
    const { urls } = await getCategoriesSiteMapAPI();
    const allUrls = urls || [];

    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${allUrls
    .map((url) => {
      // Determine priority and change frequency based on URL type
      const priority = url === '/' ? '1.0' : url.includes('post-view') ? '0.8' : '0.6';
      const changefreq = url === '/' ? 'daily' : url.includes('post-view') ? 'weekly' : 'monthly';
      
      return `
        <url>
          <loc>${SITE_URL}${url}</loc>
          <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
          <changefreq>${changefreq}</changefreq>
          <priority>${priority}</priority>
        </url>`;
    })
    .join('')}
</urlset>`;

    // Set headers for XML response
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200'); // Cache for 24 hours
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error('Error generating categories sitemap:', error);
    
    // Return 500 error
    res.statusCode = 500;
    res.end('Error generating categories sitemap');
    
    return { props: {} };
  }
}