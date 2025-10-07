// pages\sitemap\posts\static-pages.js
import { ROUTES } from "@/utils/constant";
import { generateSitemapXML, sendSitemapResponse, handleSitemapError, CACHE_DURATIONS } from "@/utils/sitemapUtils";

// Static pages with optimized metadata
const staticPages = [
    { loc: '/', priority: '1.0', changefreq: 'daily' },
    { loc: ROUTES.aboutUs, priority: '0.6', changefreq: 'monthly' },
    { loc: ROUTES.contactUs, priority: '0.6', changefreq: 'monthly' },
    { loc: ROUTES.friends, priority: '0.6', changefreq: 'monthly' },
    { loc: ROUTES.login, priority: '0.5', changefreq: 'monthly' },
    { loc: ROUTES.signup, priority: '0.5', changefreq: 'monthly' },
    { loc: ROUTES.siteLinks, priority: '0.6', changefreq: 'weekly' },
    { loc: ROUTES.terms, priority: '0.4', changefreq: 'yearly' },
    { loc: ROUTES.partners, priority: '0.7', changefreq: 'weekly' },
    { loc: ROUTES.addPartner, priority: '0.5', changefreq: 'monthly' },
];

export async function getServerSideProps({ res }) {
    try {
        // Generate XML using utility function
        const sitemap = generateSitemapXML(staticPages);
        
        // Send response with proper caching for static content
        sendSitemapResponse(res, sitemap, CACHE_DURATIONS.STATIC_PAGES);
        
        return { props: {} };
    } catch (error) {
        handleSitemapError(res, error, 'static pages sitemap generation');
        return { props: {} };
    }
}

export default function StaticPagesSitemap() {
    // Empty component (XML handled in getServerSideProps)
}