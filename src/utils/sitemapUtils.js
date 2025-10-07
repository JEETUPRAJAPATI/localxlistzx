// utils/sitemapUtils.js

/**
 * Sitemap utility functions for optimization and caching
 */

// Maximum number of URLs per sitemap file (Google's recommended limit)
export const MAX_URLS_PER_SITEMAP = 50000;

// Cache durations for different types of content
export const CACHE_DURATIONS = {
  STATIC_PAGES: 'public, s-maxage=86400, stale-while-revalidate=43200', // 24 hours
  DYNAMIC_CONTENT: 'public, s-maxage=3600, stale-while-revalidate=1800', // 1 hour
  INDEX: 'public, s-maxage=86400, stale-while-revalidate=43200', // 24 hours
};

/**
 * Generate sitemap URL with proper formatting
 * @param {string} url - The URL to format
 * @param {Object} options - Options for URL formatting
 * @returns {string} - Formatted sitemap URL entry
 */
export const formatSitemapUrl = (url, options = {}) => {
  const {
    priority = '0.6',
    changefreq = 'weekly',
    lastmod = new Date().toISOString().split('T')[0],
    baseUrl = process.env.NEXT_PUBLIC_SITE_URL
  } = options;

  return `
    <url>
      <loc>${baseUrl}${url}</loc>
      <lastmod>${lastmod}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
    </url>
  `;
};

/**
 * Generate a complete sitemap XML
 * @param {Array} urls - Array of URL objects or strings
 * @param {Object} options - Options for sitemap generation
 * @returns {string} - Complete sitemap XML
 */
export const generateSitemapXML = (urls, options = {}) => {
  if (!urls || urls.length === 0) {
    return null;
  }

  const { baseUrl = process.env.NEXT_PUBLIC_SITE_URL } = options;

  const urlEntries = urls.map(url => {
    if (typeof url === 'string') {
      // Determine priority and changefreq based on URL pattern
      let priority = '0.6';
      let changefreq = 'weekly';

      if (url === '/') {
        priority = '1.0';
        changefreq = 'daily';
      } else if (url.includes('post-view')) {
        priority = '0.8';
        changefreq = 'weekly';
      } else if (url.includes('categories') || url.includes('partners')) {
        priority = '0.7';
        changefreq = 'weekly';
      }

      return formatSitemapUrl(url, { priority, changefreq, baseUrl });
    } else if (typeof url === 'object') {
      return formatSitemapUrl(url.loc, {
        priority: url.priority || '0.6',
        changefreq: url.changefreq || 'weekly',
        lastmod: url.lastmod || new Date().toISOString().split('T')[0],
        baseUrl
      });
    }
    return '';
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urlEntries}
</urlset>`;
};

/**
 * Generate sitemap index XML
 * @param {Array} sitemaps - Array of sitemap objects
 * @param {Object} options - Options for sitemap index generation
 * @returns {string} - Complete sitemap index XML
 */
export const generateSitemapIndexXML = (sitemaps, options = {}) => {
  const { baseUrl = process.env.NEXT_PUBLIC_SITE_URL } = options;

  const sitemapEntries = sitemaps.map(sitemap => {
    const lastmod = sitemap.lastmod || new Date().toISOString();
    return `
    <sitemap>
      <loc>${baseUrl}${sitemap.loc}</loc>
      <lastmod>${lastmod}</lastmod>
    </sitemap>
    `;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${sitemapEntries}
</sitemapindex>`;
};

/**
 * Send sitemap response with proper headers
 * @param {Object} res - Response object
 * @param {string} content - Sitemap XML content
 * @param {string} cacheControl - Cache control header value
 */
export const sendSitemapResponse = (res, content, cacheControl = CACHE_DURATIONS.DYNAMIC_CONTENT) => {
  if (!content) {
    res.statusCode = 404;
    res.end();
    return;
  }

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', cacheControl);
  res.write(content);
  res.end();
};

/**
 * Handle sitemap errors gracefully
 * @param {Object} res - Response object
 * @param {Error} error - Error object
 * @param {string} context - Context where error occurred
 */
export const handleSitemapError = (res, error, context = 'sitemap generation') => {
  console.error(`Error in ${context}:`, error);
  res.statusCode = 500;
  res.end();
};