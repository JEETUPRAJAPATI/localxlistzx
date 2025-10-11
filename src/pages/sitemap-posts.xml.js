export default function SitemapPostsIndex() {
  return null;
}

export async function getServerSideProps({ res, req: _req }) {
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';

    console.log('📋 Generating sitemap-posts index...');

    // Generate entries for all post sitemaps (1-15 as shown in your example)
    const postSitemaps = [];
    for (let i = 1; i <= 15; i++) {
      postSitemaps.push(`  <sitemap>
    <loc>${SITE_URL}/sitemap-posts-${i}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`);
    }

    // Generate sitemap index for all post sitemaps
    const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${postSitemaps.join('\n')}
</sitemapindex>`;

    console.log(`✅ Generated sitemap-posts index with ${postSitemaps.length} post sitemaps`);

    // Set the correct headers for XML content
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    
    // Write the XML response
    res.write(sitemapIndex);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error('Error generating sitemap-posts.xml:', error);
    
    // Return fallback sitemap index
    const SITE_URL = 'http://localhost:3000';
    const fallbackSitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-posts-1.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-posts-2.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-posts-3.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
</sitemapindex>`;
    
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.write(fallbackSitemapIndex);
    res.end();

    return { props: {} };
  }
}