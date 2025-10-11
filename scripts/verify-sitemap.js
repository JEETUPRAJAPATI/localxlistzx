#!/usr/bin/env node

/**
 * Sitemap Verification Script
 * Run this after deployment to verify sitemap accessibility
 */

const https = require('https');
const http = require('http');

const SITE_URL = 'https://localxlist.shrawantravels.com';
const SITEMAP_FILES = [
  'sitemap.xml',
  'sitemap-index.xml',
  'sitemap-static.xml',
  'sitemap-categories.xml'
];

function checkUrl(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    
    const req = client.get(url, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve({
          url,
          status: res.statusCode,
          contentType: res.headers['content-type'],
          contentLength: data.length,
          isXML: data.trim().startsWith('<?xml'),
          hasUrls: data.includes('<url>') || data.includes('<sitemap>'),
        });
      });
    });
    
    req.on('error', (error) => {
      reject({ url, error: error.message });
    });
    
    req.setTimeout(10000, () => {
      req.destroy();
      reject({ url, error: 'Request timeout' });
    });
  });
}

async function verifySitemaps() {
  console.log('🔍 Verifying sitemap accessibility...\n');
  
  const results = [];
  
  for (const file of SITEMAP_FILES) {
    const url = `${SITE_URL}/${file}`;
    
    try {
      console.log(`Checking: ${url}`);
      const result = await checkUrl(url);
      results.push(result);
      
      if (result.status === 200) {
        console.log(`✅ ${file}: OK (${result.contentLength} bytes)`);
        if (!result.isXML) {
          console.log(`⚠️  Warning: ${file} doesn't appear to be valid XML`);
        }
        if (!result.hasUrls) {
          console.log(`⚠️  Warning: ${file} doesn't contain URL entries`);
        }
      } else {
        console.log(`❌ ${file}: HTTP ${result.status}`);
      }
    } catch (error) {
      console.log(`❌ ${file}: ${error.error}`);
      results.push(error);
    }
    
    console.log('');
  }
  
  // Summary
  console.log('📊 Summary:');
  const successful = results.filter(r => r.status === 200).length;
  const total = SITEMAP_FILES.length;
  
  console.log(`${successful}/${total} sitemaps accessible`);
  
  if (successful === total) {
    console.log('🎉 All sitemaps are working correctly!');
  } else {
    console.log('⚠️  Some sitemaps are not accessible. Check deployment.');
  }
  
  return results;
}

// Run verification if this script is executed directly
if (require.main === module) {
  verifySitemaps().catch(console.error);
}

module.exports = { verifySitemaps };