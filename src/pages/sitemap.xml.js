// pages/sitemap.xml.js
export default function Sitemap() {
  // Empty component (XML handled in getServerSideProps)
  return null;
}

export async function getServerSideProps({ res, req: _req }) {
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';
    
    // Generate post sitemap entries (add posts index + individual files)
    const postSitemaps = [];
    
    // Add main posts index back
    postSitemaps.push(`  <sitemap>
    <loc>${SITE_URL}/sitemap-posts.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`);
    
    // Add individual post sitemaps (these will be dynamically generated)
  //   for (let i = 1; i <= 15; i++) {
  //     postSitemaps.push(`  <sitemap>
  //   <loc>${SITE_URL}/sitemap-posts-${i}.xml</loc>
  //   <lastmod>${new Date().toISOString()}</lastmod>
  // </sitemap>`);
  //   }
    
    // Generate sitemap index that matches the format from localxlist.net
    const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemap-pages.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-categories.xml</loc>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemap-partners.xml</loc>
  </sitemap>
${postSitemaps.join('\n')}
</sitemapindex>`;

    // Set the correct headers for XML content
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour
    
    // Write the XML response
    res.write(sitemapIndex);
    res.end();

    return {
      props: {},
    };
  } catch (error) {
    console.error('Error generating sitemap.xml:', error);
    
    // Return error response
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.write('Error generating sitemap');
    res.end();

    return {
      props: {},
    };
  }
}