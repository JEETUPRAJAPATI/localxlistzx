import { getPostSiteMapAPI } from "@/api/apiService";
import { generateSitemapXML, sendSitemapResponse, handleSitemapError, CACHE_DURATIONS } from "@/utils/sitemapUtils";

export async function getServerSideProps({ res, params }) {
    const page = parseInt(params.page) || 1;
    
    try {
        // Get posts data from API
        const response = await getPostSiteMapAPI({ page });
        const urls = response?.urls || [];
        
        // If no URLs, return 404
        if (!urls.length) {
            res.statusCode = 404;
            res.end();
            return { props: {} };
        }
        
        // Convert URLs to objects with proper metadata for posts
        const urlsWithMetadata = urls.map(url => ({
            loc: url,
            priority: url.includes('post-view') ? '0.8' : '0.6',
            changefreq: url.includes('post-view') ? 'weekly' : 'monthly'
        }));
        
        // Generate XML using utility function
        const sitemap = generateSitemapXML(urlsWithMetadata);
        
        // Send response with caching for dynamic content
        sendSitemapResponse(res, sitemap, CACHE_DURATIONS.DYNAMIC_CONTENT);

        return { props: {} };
    } catch (error) {
        handleSitemapError(res, error, `post sitemap generation for page ${page}`);
        return { props: {} };
    }
}

export default function PostSitemap() {
    // Empty component (XML handled in getServerSideProps)
}