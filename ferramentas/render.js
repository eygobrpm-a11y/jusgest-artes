const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const jobs=JSON.parse(fs.readFileSync(process.argv[2]));const b=await chromium.launch();
for(const j of jobs){const p=await b.newPage({viewport:{width:1080,height:j.h}});await p.goto('file://'+j.html,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);fs.mkdirSync(path.dirname(j.png),{recursive:true});await p.screenshot({path:j.png});await p.close();}
await b.close();console.log('rendered',jobs.length)})();
