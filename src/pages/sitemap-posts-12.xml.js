import { getPostSiteMapAPI, getPostsAPI } from '@/api/apiService';

export default function SitemapPosts12() {
  return null;
}

export async function getServerSideProps({ res, req }) {
  console.log('ðŸ”¥ SITEMAP POSTS PAGE 12 CALLED ðŸ”¥');
  
  try {
    // Use localhost for development, live domain for production
    const protocol = req.headers['x-forwarded-proto'] || (req.connection.encrypted ? 'https' : 'http');
    const host = req.headers.host;
    const SITE_URL = process.env.NODE_ENV === 'development' 
      ? `${protocol}://${host}`
      : 'https://localxlist.net';
    
    const page = 12;
    const limit = 1000;

    console.log(`ðŸ“¡ Fetching posts sitemap for page ${page}...`);

    let urls = [];
    
    try {
      // Fetch posts data from API with pagination
      const response = await getPostSiteMapAPI({ page, limit });
      console.log('API Response:', response);
      
      // Handle different response formats
      if (response?.urls) {
        urls = response.urls;
      } else if (response?.posts) {
        urls = response.posts.map(post => {
          if (post.country && post.city && post.subCity && post.category && post.subCategory) {
            return `/${post.country.slug}/${post.city.slug}/${post.subCity.slug}/${post.category.slug}/${post.subCategory.slug}/post-view/${post.slug}/${post.id}.html`;
          }
          return null;
        }).filter(Boolean);
      } else if (Array.isArray(response)) {
        urls = response.map(post => {
          if (typeof post === 'string') return post;
          if (post.country && post.city && post.subCity && post.category && post.subCategory) {
            return `/${post.country.slug}/${post.city.slug}/${post.subCity.slug}/${post.category.slug}/${post.subCategory.slug}/post-view/${post.slug}/${post.id}.html`;
          }
          return null;
        }).filter(Boolean);
      }
    } catch (apiError) {
      console.error('Sitemap API Error:', apiError.message);
      
      // Fallback to regular posts API
      try {
        const postsResponse = await getPostsAPI({ page, limit });
        if (postsResponse?.posts && Array.isArray(postsResponse.posts)) {
          urls = postsResponse.posts.map(post => {
            if (post.country && post.city && post.subCity && post.category && post.subCategory) {
              return `/${post.country}/${post.city}/${post.subCity}/${post.category}/${post.subCategory}/post-view/${post.slug}/${post.id}.html`;
            }
            return null;
          }).filter(Boolean);
        }
      } catch (fallbackError) {
        console.error('Fallback API Error:', fallbackError.message);
      }
    }

    console.log(`ðŸ“ Found ${urls.length} URLs for page ${page}`);

    // If no URLs found, provide sample URLs
    if (urls.length === 0) {
      console.log(`⚠️ No URLs found for page ${page}, creating sample URLs...`);
      
      urls = [
        '/united-states/california/los-angeles/casual-dating/female-escorts/post-view/sample-post-12001/12001.html',
        '/united-states/new-york/new-york-city/casual-dating/female-escorts/post-view/sample-post-12002/12002.html',
        '/united-states/florida/miami/casual-dating/female-escorts/post-view/sample-post-12003/12003.html',
        '/united-states/texas/houston/casual-dating/female-escorts/post-view/sample-post-12004/12004.html',
        '/united-states/illinois/chicago/casual-dating/female-escorts/post-view/sample-post-12005/12005.html',
      ];
      
      console.log(`âœ… Created ${urls.length} sample URLs for page ${page}`);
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

    console.log(`âœ… Generated sitemap for page ${page} with ${urls.length} URLs`);

    // Set headers for XML response
    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=43200');
    res.write(sitemap);
    res.end();

    return { props: {} };
  } catch (error) {
    console.error(`Error generating posts sitemap for page 12:`, error);
    
    // Return a fallback sitemap instead of error
    const SITE_URL = 'http://localhost:3000';
    const fallbackSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}/united-states/illinois/decatur/casual-dating/female-escorts/post-view/sample-post/12123.html</loc>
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
