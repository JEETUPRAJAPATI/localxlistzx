# Sitemap Environment Variable Configuration

## Overview
The sitemap files have been updated to use the `NEXT_PUBLIC_SITE_URL` environment variable instead of hardcoded URLs.

## Updated Files
✅ **Main sitemap files (UPDATED):**
- `src/pages/sitemap.xml.js` - Main sitemap index
- `src/pages/sitemap-pages.xml.js` - Static pages sitemap
- `src/pages/sitemap-posts.xml.js` - Posts sitemap index
- `src/pages/sitemap-partners.xml.js` - Partners sitemap
- `src/pages/sitemap-categories.xml.js` - Categories sitemap
- `src/pages/sitemap-posts-[page].xml.js` - Dynamic posts sitemap
- `src/pages/sitemap/posts/categories.js` - Categories sitemap (modern)
- `src/pages/sitemap/posts/partners.js` - Partners sitemap (modern)
- `src/pages/sitemap/posts/static-pages.js` - Static pages sitemap (modern)
- `src/pages/sitemap/posts/[page].js` - Dynamic posts sitemap (modern)

⚠️ **Remaining files to update:**
- `src/pages/sitemap-posts-4.xml.js` through `src/pages/sitemap-posts-15.xml.js`

## Environment Variable Setup

### 1. Set Environment Variable
Add the following environment variable to your deployment environment:

```bash
NEXT_PUBLIC_SITE_URL=https://localxlist.net
```

### 2. Local Development
For local development, you can create a `.env.local` file in the project root:

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Production Deployment
Make sure to set this in your production environment:

```bash
NEXT_PUBLIC_SITE_URL=https://localxlist.net
```

## Benefits

1. **Dynamic URL Configuration**: URLs are now configurable via environment variables
2. **Environment-specific URLs**: Different URLs for development, staging, and production
3. **Easy Domain Changes**: Change domain by updating environment variable
4. **Better Security**: No hardcoded URLs in the codebase

## Available Sitemaps

Once the environment variable is set, your sitemaps will be available at:

- **Main sitemap index**: `{NEXT_PUBLIC_SITE_URL}/sitemap.xml`
- **Static pages**: `{NEXT_PUBLIC_SITE_URL}/sitemap-pages.xml`
- **Categories**: `{NEXT_PUBLIC_SITE_URL}/sitemap-categories.xml`
- **Partners**: `{NEXT_PUBLIC_SITE_URL}/sitemap-partners.xml`
- **Posts**: `{NEXT_PUBLIC_SITE_URL}/sitemap-posts-1.xml` (and subsequent pages)

## Testing

To test your sitemaps after setting up the environment variable:

1. Set the `NEXT_PUBLIC_SITE_URL` environment variable
2. Build and start your application
3. Visit `{NEXT_PUBLIC_SITE_URL}/sitemap.xml` to verify the sitemap index
4. Check that all URLs in the sitemaps use your configured domain

## Next Steps

1. Set `NEXT_PUBLIC_SITE_URL=https://localxlist.net` in your production environment
2. Optionally update the remaining numbered sitemap files (sitemap-posts-4 through 15)
3. Test all sitemaps to ensure they're generating correctly
4. Submit the main sitemap to Google Search Console

## Note

The utility functions in `src/utils/sitemapUtils.js` already use `process.env.NEXT_PUBLIC_SITE_URL` as the default base URL, so any new sitemap files created using these utilities will automatically use the environment variable.