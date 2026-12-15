import puppeteer from 'puppeteer-core';
const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-gpu','--hide-scrollbars']});
const p=await b.newPage(); await p.setViewport({width:390,height:844});
await p.goto('https://sushanthpaatnaik.com/early-works',{waitUntil:'networkidle2',timeout:45000});
await p.evaluate(async()=>{const H=document.documentElement.scrollHeight;for(let y=0;y<H;y+=800){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,80));}});
await new Promise(r=>setTimeout(r,1000));
const html=await p.evaluate(()=>{const el=[...document.querySelectorAll('span')].find(s=>/Chapter/i.test(s.innerText)); return el? el.parentElement.outerHTML.slice(0,1000):'none';});
console.log(html);
await b.close();
