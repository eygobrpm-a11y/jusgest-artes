const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [mode,arg]=process.argv.slice(2);const dur=JSON.parse(fs.readFileSync('dur.json'));
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('console',m=>console.log('C:',m.text()));p.on('pageerror',e=>console.log('E:',e.message));
await p.addInitScript(d=>{window.DUR=d},dur);await p.goto('http://localhost:8765/scene.html');await p.evaluate(()=>document.fonts.ready);
await p.waitForFunction(()=>window.ready,null,{timeout:60000});
if(mode=='stills'){for(const t of arg.split(',').map(Number)){await p.evaluate(t=>renderAt(t),t);await p.screenshot({path:`still-${t}.png`})}}
else{const fps=+arg;const total=await p.evaluate(()=>TOTAL);fs.mkdirSync('frames',{recursive:true});const n=Math.ceil(total*fps);
for(let i=0;i<n;i++){await p.evaluate(t=>renderAt(t),i/fps);await p.screenshot({path:`frames/f${String(i).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});if(i%100==0)console.log(i,'/',n)}}
await b.close()})();
