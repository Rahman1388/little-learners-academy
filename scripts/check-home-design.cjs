"use strict";
// Static design guardrails. Not a substitute for rendered browser/AT WCAG review.
const fs=require("node:fs");
const assert=require("node:assert/strict");
const read=name=>fs.readFileSync(name,"utf8");
const css=read("styles.css"),html=read("index.html"),logo=read("academy-header.svg"),sw=read("sw.js");
const hex=h=>h.replace("#","").match(/.{2}/g).map(x=>parseInt(x,16)/255);
const lin=x=>x<=0.04045?x/12.92:Math.pow((x+0.055)/1.055,2.4);
function luminance(color){const [r,g,b]=hex(color).map(lin);return 0.2126*r+0.7152*g+0.0722*b;}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
const pairs=[
 ["navy body on ivory","#16324A","#FFF9EF",4.5],
 ["white button text on teal","#FFFFFF","#005B50",4.5],
 ["teal link on ivory","#005B50","#FFF9EF",4.5],
 ["secondary dark text on cream","#604914","#FFF1BD",4.5],
 ["navy on mint","#16324A","#E2F5E9",4.5],
 ["gold sun outline on ivory","#9C6100","#FFF9EF",3]
];
for(const [label,fg,bg,min] of pairs){const value=contrast(fg,bg);assert(value>=min,label+" has insufficient contrast: "+value.toFixed(2)+":1");console.log("PASS "+label+" "+value.toFixed(2)+":1");}
assert(css.includes("--lla-teal:#005B50")&&css.includes("--lla-navy:#16324A"),"Required palette missing");
assert(html.includes('src="./academy-header.svg"'),"Homepage does not load the horizontal header");
assert(logo.includes('viewBox="0 0 1200 400"'),"Header aspect ratio changed unexpectedly");
assert(logo.includes('stroke="#9C6100"'),"Sun-outline contrast fix missing");
assert(logo.includes('font-size="60"')&&logo.includes("Learn • Discover • Grow"),"Header slogan too small or missing");
assert(css.includes("max-width:360px")&&css.includes("max-width:330px")&&css.includes("max-width:320px")&&css.includes("max-width:280px"),"Expected responsive header widths not present");
assert(css.includes(".menuTitle button{min-width:56px"),"Menu close target too small");
assert(css.includes(".menuSections a{min-height:56px"),"Menu links target size regression");
assert(html.includes('href="./choose-grade.html"'),"Grade selector missing from main page");
assert(sw.includes('"./academy-header.svg"'),"New header not in offline asset list");
console.log("PASS Academy logo/header, responsive design rules and cache references.");
console.log("NOTE: Static checks cannot certify iPhone layout, 200% zoom, screen-reader behavior or all pages' WCAG compliance.");
