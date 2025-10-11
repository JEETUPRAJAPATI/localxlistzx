export default function SitemapPartners() {
  return null;
}

export async function getServerSideProps({ res, req: _req }) {
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';
    
    // Basic partners URLs (since API function doesn't exist)
    const partnerUrls = [
      '/partners/',
      '/partners/add/',
    ];

    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${partnerUrls.map(url => `  <url>
    <loc>${SITE_URL}${url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`).join('\n')}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error('Error generating sitemap-partners.xml:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.write('Error generating partners sitemap');
    res.end();
    return { props: {} };
  }
}