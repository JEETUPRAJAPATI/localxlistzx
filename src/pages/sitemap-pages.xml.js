export default function SitemapPages() {
  return null;
}

export async function getServerSideProps({ res, req: _req }) {
  try {
    // Use NEXT_PUBLIC_SITE_URL environment variable
    const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://localxlist.net';
    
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

    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticPages.map(page => `  <url>
    <loc>${SITE_URL}${page}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error('Error generating sitemap-pages.xml:', error);
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain');
    res.write('Error generating sitemap');
    res.end();
    return { props: {} };
  }
}