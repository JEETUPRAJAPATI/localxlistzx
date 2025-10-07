// pages/sitemap.xml.js
import { getSiteMapInfoAPI } from "@/api/apiService";

export default function Sitemap() {
  // Empty component (XML handled in getServerSideProps)
}

// Helper function to get the number of post sitemap pages needed
const getPostSitemapCount = async () => {
  try {
    // If you have a sitemap info API endpoint, use it
    const info = await getSiteMapInfoAPI();
    return info?.postSitemapCount || 1;
  } catch {
    console.log('Using fallback method to determine sitemap count');
    
    // Fallback: Try to get first page and determine from response
    try {
      const { getPostSiteMapAPI } = await import("@/api/apiService");
      const firstPage = await getPostSiteMapAPI({ page: 1 });
      
      // If no URLs in first page, return 0
      if (!firstPage?.urls || firstPage.urls.length === 0) {
        return 0;
      }
      
      // If there's pagination info, use it
      if (firstPage.totalPages) {
        return firstPage.totalPages;
      }
      
      // Otherwise, assume we need to check a few pages to find the actual count
      let pageCount = 1;
      for (let i = 2; i <= 10; i++) { // Check up to 10 pages max
        try {
          const page = await getPostSiteMapAPI({ page: i });
          if (!page?.urls || page.urls.length === 0) {
            break;
          }
          pageCount = i;
        } catch {
          break;
        }
      }
      return pageCount;
    } catch {
      console.log('Fallback method failed, defaulting to 1 page');
      return 1;
    }
  }
};

export async function getServerSideProps({ res }) {
  try {
    // Get the actual number of post sitemap pages needed
    const postSitemapCount = await getPostSitemapCount();
    
    // Build sitemap index dynamically
    const staticSitemaps = `
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-pages.xml</loc>
        </sitemap>
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-categories.xml</loc>
        </sitemap>
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-partners.xml</loc>
        </sitemap>`;
    
    // Only add post sitemaps if there are actually posts
    const postSitemaps = postSitemapCount > 0 
      ? Array.from({ length: postSitemapCount }, (_, i) => `
          <sitemap>
            <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-posts-${i + 1}.xml</loc>
            <lastmod>${new Date().toISOString()}</lastmod>
          </sitemap>
        `).join('')
      : '';

    const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
      <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        ${staticSitemaps}
        ${postSitemaps}
      </sitemapindex>`;

    res.setHeader('Content-Type', 'text/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200'); // Cache for 24 hours
    res.write(sitemapIndex);
    res.end();
    
    return { props: {} };
  } catch (error) {
    console.error('Error generating sitemap index:', error);
    
    // Fallback to minimal sitemap index
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
      <sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-pages.xml</loc>
        </sitemap>
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-categories.xml</loc>
        </sitemap>
        <sitemap>
          <loc>${process.env.NEXT_PUBLIC_SITE_URL}/sitemap-partners.xml</loc>
        </sitemap>
      </sitemapindex>`;
    
    res.setHeader('Content-Type', 'text/xml');
    res.write(fallbackSitemap);
    res.end();
    
    return { props: {} };
  }
}