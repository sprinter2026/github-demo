// Captures element screenshots + child boxes (relative, CSS px) for annotated figures.
const {chromium}=require('playwright');const fs=require('fs');
const FILE=process.argv[2];const OUT=process.argv[3];
const SPEC=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
(async()=>{const b=await chromium.launch();
for(const lang of ['en','id']){
 const ctx=await b.newContext({viewport:{width:1280,height:1900},deviceScaleFactor:1.5,colorScheme:'light'});const p=await ctx.newPage();
 await p.goto(FILE);await p.waitForTimeout(900);
 if(lang==='id'){await p.locator('#lang-id').click();await p.waitForTimeout(600)}
 const boxes={};
 const shoot=async(name,sel,marks,opts={})=>{
   if(opts.view==='depth'){await p.locator('#nav-depth').click();await p.waitForTimeout(1200)}
   if(opts.view==='home'){await p.locator('#nav-home').click();await p.waitForTimeout(600)}
   if(opts.zoom){await p.locator(opts.zoom).click();await p.waitForTimeout(700)}
   if(opts.clip){await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(250)}
   const e=p.locator(sel).first();if(!opts.clip){await e.scrollIntoViewIfNeeded();await p.waitForTimeout(250)}
   const r=await e.evaluate((el,marks)=>{const R=el.getBoundingClientRect();const out=[];
     for(const m of marks){const sels=Array.isArray(m)?m:[m];let u=null;
       for(const s of sels){const qs=s[0]==='*'?[...el.querySelectorAll(s.slice(1))]:[el.querySelector(s)];for(const q of qs){if(!q)continue;const x=q.getBoundingClientRect();
         u=u?{l:Math.min(u.l,x.left),t:Math.min(u.t,x.top),r:Math.max(u.r,x.right),b:Math.max(u.b,x.bottom)}:{l:x.left,t:x.top,r:x.right,b:x.bottom}}}
       out.push(u?{x:u.l-R.left,y:u.t-R.top,w:u.r-u.l,h:u.b-u.t}:null)}
     return {w:R.width,h:R.height,m:out}},marks);
   if(opts.clip){r.w=1280;r.h=opts.clip;await p.screenshot({path:`${OUT}/raw_${lang}_${name}.png`,clip:{x:0,y:0,width:1280,height:opts.clip}})}else await e.screenshot({path:`${OUT}/raw_${lang}_${name}.png`});boxes[name]=r;
   if(opts.zoom){await p.keyboard.press('Escape');await p.waitForTimeout(250)}
 };
 for(const s of SPEC)await shoot(s.name,s.sel,s.marks,s.opts||{});
 fs.writeFileSync(`${OUT}/boxes_${lang}.json`,JSON.stringify(boxes));
 await ctx.close()}
await b.close()})();
