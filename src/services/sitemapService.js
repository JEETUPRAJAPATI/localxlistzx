import apiClient from '../utils/axios';

// Base URL for the website
export const SITE_BASE_URL = 'https://localxlist.shrawantravels.com';

// Cache duration in milliseconds (24 hours)
const CACHE_DURATION = 24 * 60 * 60 * 1000;

// Simple in-memory cache
const cache = new Map();

/**
 * Get cached data or fetch new data if cache is expired
 */
const getCachedData = async (key, fetchFunction) => {
  const cached = cache.get(key);
  
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }

  try {
    const data = await fetchFunction();
    cache.set(key, {
      data,
      timestamp: Date.now()
    });
    return data;
  } catch (error) {
    console.error(`Error fetching ${key}:`, error);
    // Return cached data if available, even if expired
    if (cached) {
      return cached.data;
    }
    return null;
  }
};

/**
 * Fetch all categories for sitemap
 */
export const getAllCategoriesForSitemap = async () => {
  return getCachedData('categories', async () => {
    const response = await apiClient.get('/api/v1/categories/sitemap');
    return response.data.data || [];
  });
};

/**
 * Fetch posts count for pagination
 */
export const getPostsCountForSitemap = async () => {
  return getCachedData('posts-count', async () => {
    const response = await apiClient.get('/api/v1/posts/sitemap/count');
    return response.data.data?.count || 0;
  });
};

/**
 * Fetch paginated posts for sitemap
 */
export const getPostsForSitemap = async (page = 1, limit = 1000) => {
  return getCachedData(`posts-page-${page}`, async () => {
    const response = await apiClient.get('/api/v1/posts/sitemap', {
      params: { page, limit }
    });
    return response.data.data || [];
  });
};

/**
 * Calculate total number of post sitemap pages
 */
export const getPostSitemapPagesCount = async () => {
  const totalPosts = await getPostsCountForSitemap();
  return Math.ceil(totalPosts / 1000);
};

/**
 * Clear cache (useful for development)
 */
export const clearSitemapCache = () => {
  cache.clear();
};