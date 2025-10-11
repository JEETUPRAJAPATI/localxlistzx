import dynamic from 'next/dynamic';
import { unslugify, slugify } from '@/utils/helpers';
import { getPostDetailSEOAPI, getPostSiteMapAPI, getPostsAPI } from '@/api/apiService';
import SEO from '@/components/SEO';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { setHeadSeo_ACTION } from '@/store/headSeoSlice';
const PostDetail = dynamic(() => import('@/components/PostDetail'), {
    ssr: false,
});

export async function getStaticPaths() {
    // For local development, create some sample paths to test
    // This avoids API dependency issues during local testing
    const samplePaths = [
        {
            params: {
                country: 'united-states',
                city: 'illinois',
                subCity: 'decatur',
                category: 'casual-dating',
                subCategory: 'female-escorts',
                slug: 'sample-post',
                id: '123'
            }
        },
        {
            params: {
                country: 'united-states',
                city: 'kansas',
                subCity: 'manhattan',
                category: 'casual-dating',
                subCategory: 'female-escorts',
                slug: 'another-post',
                id: '456'
            }
        }
    ];

    // Try to get real posts from API in production/build
    if (process.env.NODE_ENV === 'production') {
        try {
            console.log('🔍 Fetching posts for static path generation...');
            
            // Try to get posts from the sitemap API first
            let allPosts = [];
            
            try {
                const sitemapResponse = await getPostSiteMapAPI();
                if (sitemapResponse && sitemapResponse.length > 0) {
                    allPosts = sitemapResponse;
                    console.log(`✅ Got ${allPosts.length} posts from sitemap API`);
                }
            } catch {
                console.log('⚠️ Sitemap API failed, trying posts API...');
                
                // Fallback to regular posts API
                try {
                    const postsResponse = await getPostsAPI();
                    if (postsResponse && postsResponse.data && postsResponse.data.length > 0) {
                        allPosts = postsResponse.data;
                        console.log(`✅ Got ${allPosts.length} posts from posts API`);
                    }
                } catch {
                    console.log('⚠️ Posts API also failed, using sample paths');
                }
            }

            // Generate paths from post data if available
            if (allPosts.length > 0) {
                const apiPaths = allPosts.map(post => {
                    // Extract URL parts from the post URL or use post properties
                    let country, city, subCity, category, subCategory, slug, id;
                    
                    if (post.url) {
                        // Parse URL pattern: /country/city/subCity/category/subCategory/post-view/slug/id.html
                        const urlParts = post.url.replace('.html', '').split('/').filter(Boolean);
                        if (urlParts.length >= 8) {
                            [country, city, subCity, category, subCategory, , slug, id] = urlParts;
                        }
                    }
                    
                    // Fallback to post properties if URL parsing fails
                    if (!country || !city || !id) {
                        country = slugify(post.country || 'united-states');
                        city = slugify(post.city || 'default-city');
                        subCity = slugify(post.subCity || post.city || 'default-subcity');
                        category = slugify(post.category || 'default-category');
                        subCategory = slugify(post.subCategory || post.category || 'default-subcategory');
                        slug = slugify(post.title || 'post');
                        id = post.id || post.post_id || Math.random().toString();
                    }

                    return {
                        params: {
                            country: country,
                            city: city,
                            subCity: subCity,
                            category: category,
                            subCategory: subCategory,
                            slug: slug,
                            id: id.toString()
                        }
                    };
                }).filter(path => path.params.id);

                console.log(`🛤️ Generated ${apiPaths.length} static paths for posts`);
                return {
                    paths: apiPaths.slice(0, 100), // Limit to first 100 posts
                    fallback: false,
                };
            }
        } catch (error) {
            console.error('❌ Error generating static paths:', error);
        }
    }

    // Return sample paths for development or if API fails
    console.log('🛤️ Using sample paths for local development');
    return {
        paths: samplePaths,
        fallback: false, // Must be false for static export
    };
}

export async function getStaticProps({ params }) {
    const {
        country,
        city,
        subCity,
        category,
        subCategory,
        id
    } = params;

    try {

        const [seoData] = await Promise.all([
            await getPostDetailSEOAPI(
                unslugify(country),
                unslugify(city),
                unslugify(subCity),
                unslugify(category),
                unslugify(subCategory),
                id,
            ),
        ]);
        // Only return notFound if it's truly invalid

        if (!seoData || !seoData.title) {
            return { notFound: true };
        }
        return {
            props: {
                seoData,
            },
        };
    } catch (error) {
        console.error('Data fetch error:', error);
        return {
            props: {
                seoData: {},
                params: {}
            },
        };
    }
}

export default function PostDetailPage({ seoData }) {
    const dispatch = useDispatch();

    useEffect(() => {
        if (seoData && Object.keys(seoData).length > 0) {
            dispatch(setHeadSeo_ACTION(seoData));
        }
    }, [seoData, dispatch]);

    return (
        <>
            <SEO seoData={seoData} />
            <PostDetail />
        </>
    );
}
