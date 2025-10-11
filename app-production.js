/*global require*/
/*eslint no-undef: "error"*/
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const util = require('util');
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Create custom log files
const logDir = __dirname;
const debugLog = fs.createWriteStream(`${logDir}/debug.log`, { flags: 'a' });
const errorLog = fs.createWriteStream(`${logDir}/error.log`, { flags: 'a' });

// Enhanced console.log that writes to files AND stdout
const originalLog = console.log;
const originalError = console.error;

console.log = function (...args) {
    const timestamp = new Date().toISOString();
    const message = `[${timestamp}] INFO: ${util.format(...args)}\n`;
    debugLog.write(message);
    originalLog.apply(console, args);
};

console.error = function (...args) {
    const timestamp = new Date().toISOString();
    const message = `[${timestamp}] ERROR: ${util.format(...args)}\n`;
    errorLog.write(message);
    originalError.apply(console, args);
};

// Log startup information
console.log('=== LocalXList Production Server Starting ===');
console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('NEXT_PUBLIC_NODE_ENV:', process.env.NEXT_PUBLIC_NODE_ENV);
console.log('PORT:', process.env.PORT);
console.log('Current directory:', __dirname);
console.log('Node version:', process.version);

const dev = process.env.NEXT_PUBLIC_NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;

console.log('Starting Next.js app with dev mode:', dev);

const app = next({ dev });
const handle = app.getRequestHandler();

// Sitemap serving function
const serveSitemap = (res, filePath, contentType = 'application/xml; charset=utf-8') => {
    try {
        if (fs.existsSync(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            res.writeHead(200, {
                'Content-Type': contentType,
                'Cache-Control': 'public, max-age=3600',
                'X-Robots-Tag': 'index, follow'
            });
            res.end(content);
            console.log(`✅ Served sitemap: ${filePath}`);
            return true;
        }
    } catch (error) {
        console.error(`❌ Error serving sitemap ${filePath}:`, error);
    }
    return false;
};

// Robots.txt serving function
const serveRobots = (res) => {
    const robotsPath = path.join(__dirname, 'public', 'robots.txt');
    return serveSitemap(res, robotsPath, 'text/plain; charset=utf-8');
};

app.prepare().then(() => {
    createServer(async (req, res) => {
        try {
            const parsedUrl = parse(req.url, true);
            const { pathname } = parsedUrl;

            console.log(`📡 Request: ${req.method} ${pathname}`);

            // Handle static sitemap files from public directory
            if (pathname.startsWith('/sitemap') && pathname.endsWith('.xml')) {
                const sitemapPath = path.join(__dirname, 'public', pathname);
                if (serveSitemap(res, sitemapPath)) {
                    return;
                }
            }

            // Handle robots.txt
            if (pathname === '/robots.txt') {
                if (serveRobots(res)) {
                    return;
                }
            }

            // Handle all other requests with Next.js
            await handle(req, res, parsedUrl);
            
        } catch (err) {
            console.error('❌ Error handling request:', err);
            res.statusCode = 500;
            res.end('Internal Server Error');
        }
    })
    .once('error', (err) => {
        console.error('❌ Server error:', err);
        process.exit(1);
    })
    .listen(port, hostname, () => {
        console.log(`\n🚀 LocalXList Production Server Ready!`);
        console.log(`🌐 Server running on http://${hostname}:${port}`);
        console.log(`🗺️ Sitemaps available at:`);
        console.log(`   - http://localhost:${port}/sitemap.xml`);
        console.log(`   - http://localhost:${port}/sitemap-posts.xml`);
        console.log(`   - http://localhost:${port}/sitemap-posts-1.xml to sitemap-posts-15.xml`);
        console.log(`   - http://localhost:${port}/sitemap-pages.xml`);
        console.log(`   - http://localhost:${port}/sitemap-categories.xml`);
        console.log(`   - http://localhost:${port}/sitemap-partners.xml`);
        console.log(`   - http://localhost:${port}/robots.txt`);
        console.log(`\n📊 Logs being written to:`);
        console.log(`   - ${logDir}/debug.log`);
        console.log(`   - ${logDir}/error.log`);
        console.log(`\n✅ Ready for production traffic!`);
    });
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('🛑 SIGTERM received, shutting down gracefully...');
    debugLog.end();
    errorLog.end();
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('🛑 SIGINT received, shutting down gracefully...');
    debugLog.end();
    errorLog.end();
    process.exit(0);
});