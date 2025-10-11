"use strict";(()=>{var a={};a.id=9566,a.ids=[636,3220,9566],a.modules={8137:a=>{a.exports=require("redux-logger")},8732:a=>{a.exports=require("react/jsx-runtime")},14062:a=>{a.exports=import("react-redux")},21724:(a,b,c)=>{function d(){return null}async function e({res:a,req:b}){try{b.headers["x-forwarded-proto"]||b.connection.encrypted,b.headers.host,console.log("\uD83D\uDCCB Generating sitemap-posts index...");let c=[];for(let a=1;a<=15;a++)c.push(`  <sitemap>
    <loc>https://localxlist.net/sitemap-posts-${a}.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`);let d=`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${c.join("\n")}
</sitemapindex>`;return console.log(`✅ Generated sitemap-posts index with ${c.length} post sitemaps`),a.setHeader("Content-Type","application/xml; charset=utf-8"),a.setHeader("Cache-Control","public, max-age=3600"),a.write(d),a.end(),{props:{}}}catch(d){console.error("Error generating sitemap-posts.xml:",d);let b="http://localhost:3000",c=`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${b}/sitemap-posts-1.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${b}/sitemap-posts-2.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${b}/sitemap-posts-3.xml</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>
</sitemapindex>`;return a.setHeader("Content-Type","application/xml; charset=utf-8"),a.write(c),a.end(),{props:{}}}}c.r(b),c.d(b,{default:()=>d,getServerSideProps:()=>e})},29825:a=>{a.exports=require("prop-types")},33873:a=>{a.exports=require("path")},39756:a=>{a.exports=import("redux")},40361:a=>{a.exports=require("next/dist/compiled/next-server/pages.runtime.prod.js")},46060:a=>{a.exports=require("next/dist/shared/lib/no-fallback-error.external.js")},69198:a=>{a.exports=import("@reduxjs/toolkit")},82015:a=>{a.exports=require("react")},85053:(a,b,c)=>{c.a(a,async(a,d)=>{try{c.r(b),c.d(b,{config:()=>q,default:()=>m,getServerSideProps:()=>p,getStaticPaths:()=>o,getStaticProps:()=>n,handler:()=>y,reportWebVitals:()=>r,routeModule:()=>x,unstable_getServerProps:()=>v,unstable_getServerSideProps:()=>w,unstable_getStaticParams:()=>u,unstable_getStaticPaths:()=>t,unstable_getStaticProps:()=>s});var e=c(63885),f=c(80237),g=c(81413),h=c(15714),i=c(25546),j=c(21724),k=c(12289),l=a([i]);i=(l.then?(await l)():l)[0];let m=(0,g.M)(j,"default"),n=(0,g.M)(j,"getStaticProps"),o=(0,g.M)(j,"getStaticPaths"),p=(0,g.M)(j,"getServerSideProps"),q=(0,g.M)(j,"config"),r=(0,g.M)(j,"reportWebVitals"),s=(0,g.M)(j,"unstable_getStaticProps"),t=(0,g.M)(j,"unstable_getStaticPaths"),u=(0,g.M)(j,"unstable_getStaticParams"),v=(0,g.M)(j,"unstable_getServerProps"),w=(0,g.M)(j,"unstable_getServerSideProps"),x=new e.PagesRouteModule({definition:{kind:f.RouteKind.PAGES,page:"/sitemap-posts.xml",pathname:"/sitemap-posts.xml",bundlePath:"",filename:""},distDir:".next",relativeProjectDir:"",components:{App:i.default,Document:h.default},userland:j}),y=(0,k.U)({srcPage:"/sitemap-posts.xml",config:q,userland:j,routeModule:x,getStaticPaths:o,getStaticProps:n,getServerSideProps:p});d()}catch(a){d(a)}})},96017:a=>{a.exports=require("@react-oauth/google")},96196:a=>{a.exports=require("next-redux-wrapper")}};var b=require("../webpack-runtime.js");b.C(a);var c=b.X(0,[1869,253,8456,8004,690,5323,1277,1345,9171,5092,4301],()=>b(b.s=85053));module.exports=c})();