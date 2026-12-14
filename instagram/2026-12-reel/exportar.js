const {chromium}=require('playwright');const FPS=30;const only=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
await p.goto('file:///tmp/claude-0/s/097973593106/reel/reel.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const T=await p.evaluate(()=>TOTAL);const n=Math.round(T*FPS);console.log('seg',T,'frames',n);
const list=only?only.split(',').map(Number):[...Array(n).keys()].map(i=>i/FPS);
for(let k=0;k<list.length;k++){const t=list[k];await p.evaluate(t=>render(t),t);
 await p.screenshot({path:only?`/tmp/claude-0/s/097973593106/reel/prev-${t}.jpg`:`/tmp/claude-0/s/097973593106/reel/f/${String(k).padStart(4,'0')}.jpg`,type:'jpeg',quality:93})}
await b.close()})();
