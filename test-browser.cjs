const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const http=require('node:http'),fs=require('node:fs')
const server=http.createServer((req,res)=>{
 const path=req.url.split('?')[0]
 if(!['/demo55.html','/offline-alpha.js'].includes(path)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',path.endsWith('js')?'application/javascript':'text/html;charset=utf-8')
 res.end(fs.readFileSync(__dirname+path))
})
server.listen(0,'127.0.0.1',async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const ctx=await browser.newContext({viewport:{width:390,height:844},locale:'de-DE'})
 const p=await ctx.newPage(),errors=[]
 p.on('pageerror',e=>{console.log(e);errors.push(e.message)})
 p.setDefaultTimeout(4000)
 const url='http://127.0.0.1:'+server.address().port+'/demo55.html'
 await p.goto(url)
 console.log('Laden in ms',await p.evaluate(()=>performance.getEntriesByType('navigation')[0].loadEventEnd))
 await p.evaluate(()=>navigator.serviceWorker.ready.then(()=>true))
 const langs=await p.evaluate(()=>[...$('language').options].map(o=>o.value))
 assert.equal(new Set(langs).size,23)
 for(const l of langs)assert.equal(await p.evaluate(l=>{setLanguage(l);return document.documentElement.lang},l),l)
 await p.evaluate(()=>setLanguage('de'))
 assert.equal(await p.evaluate(()=>s.coins),1000)
 await p.evaluate(()=>shopOpen())
 assert(!await p.locator('#shop').innerText().then(t=>t.includes('€')))
 await p.evaluate(()=>{s.coins=0;shopDraw();$('offers').querySelector('button').click()})
 assert.equal(await p.evaluate(()=>s.gifts.rotate),0)
 assert.equal(await p.evaluate(()=>{s.coins=5000;for(const [i,k] of Object.keys(costs).entries()){
 const before=s.gifts[k];$('offers').children[i].querySelector('button').click()
 if(s.gifts[k]!==before+1)throw Error(k)
 }closeAll();return s.coins}),2100)
 await p.click('#playBtn')
 await p.click('#inventory button:nth-child(3)')
 await p.click('#turnChoices button')
 assert.equal(await p.evaluate(()=>s.gifts.swap),1)
 await p.evaluate(()=>{
 const r=s.run
 r.pieces[0]={cells:[[0,0],[0,1]],color:colors[0]};r.selected=0;openRotate()
 if(r.pieces[0].cells[1][0]!==1||s.gifts.rotate!==0)throw Error('Drehen')
 place(0,0);ability('undo')
 if(s.gifts.undo||s.run.moves!==0)throw Error('Zurück')
 place(0,0);ability('bomb');place(1,1);fireBomb()
 if(s.gifts.bomb!==1||s.run.board.flat().some(Boolean))throw Error('Bombe')
 for(const vertical of [true,false]){
 s.run.board[2][3]=colors[0];eraseStart(vertical);place(2,3);fireBomb()
 if(s.run.board.flat().some(Boolean))throw Error('Blitz')
 }
 if(s.gifts.erase!==0||s.stats.perfect)throw Error('Inventar')
 s.run.board[0][0]=colors[0];extraMenu()
 })
 p.once('dialog',d=>d.dismiss());await p.click('#wipeAction')
 assert.equal(await p.evaluate(()=>s.gifts.wipe),1)
 p.once('dialog',d=>d.accept());await p.click('#wipeAction')
 assert(await p.evaluate(()=>!s.gifts.wipe&&!s.run.board.flat().some(Boolean)&&!s.stats.perfect))
 const before=await p.evaluate(()=>JSON.stringify([s.run.board,s.run.score,s.coins,s.gifts]))
 await ctx.setOffline(true);await p.reload()
 assert.equal(await p.evaluate(()=>JSON.stringify([s.run.board,s.run.score,s.coins,s.gifts])),before)
 await ctx.setOffline(false)
 await p.evaluate(()=>{localStorage.removeItem(KEY);localStorage.setItem(FROM55,JSON.stringify({version:55,best:1600000,coins:0,run:s.run,gifts:{undo:4},extras:['prism52']}))})
 await p.reload()
 assert(await p.evaluate(()=>s.best===1600000&&s.coins===0&&s.gifts.undo===4&&s.extras.includes('prism52')&&s.run.assisted&&JSON.parse(read(FROM55)).version===55))
 await p.setViewportSize({width:1280,height:800});await p.click('#playBtn')
 assert.equal(await p.locator('#board').count(),1)
 assert.deepEqual(errors,[])
 console.log('OK Sprachwechsel, Inventar, sechs Fähigkeiten, Offline-Neuladen, Migration und Fortsetzen')
 }finally{await browser.close();server.close()}
})
