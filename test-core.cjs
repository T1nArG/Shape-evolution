const assert=require('node:assert/strict')
const fs=require('node:fs')
const source=fs.readFileSync(__dirname+'/demo55.html','utf8').split('<script>')[1].split('let audio;')[0]
const {freshRun,makeTray,move,normalize,seeded,thresholds,levelFactor,linePoints,updateSeries,canPlace,clearLines,fits,undoMove,eventStep,eventStart}=new Function(source+';return {freshRun,makeTray,move,normalize,seeded,thresholds,levelFactor,linePoints,updateSeries,canPlace,clearLines,fits,undoMove,eventStep,eventStart}')()
const rng=seeded('ShapeX/1')
assert.deepEqual(thresholds,[0,10000,50000,100000,250000,500000,1000000])
thresholds.forEach((t,i)=>assert.equal(levelFactor(t),i/6))
assert.equal(levelFactor(2e6),1)
assert.deepEqual([1,2,3,4,5,6].map(n=>linePoints(n)),[1600,4800,9600,16000,24000,28800])
const chain={chain:0,misses:0}
assert.deepEqual([1,0,1,0,0,1].map(n=>updateSeries(chain,n)),[0,0,400,0,0,0])
assert.deepEqual(freshRun(seeded('x')),freshRun(seeded('x')))
// Unbegrenzte Suche zur Kontrolle, unabhängig vom Suchbudget des Generators.
function witness(b,tray){
 for(const [i,p] of tray.entries())for(let y=0;y<b.length;y++)for(let x=0;x<b.length;x++){
   if(!fits(b,p,y,x))continue
   if(tray.length===1)return true
   const next=b.map(row=>row.slice())
   for(const [dy,dx] of p.cells)next[y+dy][x+dx]=p.color
   clearLines(next)
   if(witness(next,tray.filter((_,n)=>n!==i)))return true
 }
 return false
}
const times=[]
for(let i=0;i<10000;i++){
 const n=[6,8,9][i%3],board=Array.from({length:n},()=>Array.from({length:n},()=>rng()<i%100/100?'#abcdef':null))
 clearLines(board)
 const r={score:thresholds[i%7],board},t=performance.now()
 makeTray(r,rng)
 times.push(performance.now()-t)
 assert.equal(r.pieces.length,3)
 assert(witness(board,r.pieces),i+'')
}
times.sort((a,b)=>a-b)
console.log('10000 Gruppen, ms P50/P95/P99',...[5000,9500,9900].map(i=>times[i].toFixed(3)))
let scores=[],turns=0
for(let i=0;i<1000;i++){
 const a=normalize({},false),r=a.run=freshRun(rng)
 while(r.selected!==-1){
   const options=[]
   r.pieces.forEach((p,j)=>{
     if(p)for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(fits(r.board,p,y,x))options.push([j,y,x])
   })
   const [j,y,x]=options[Math.floor(rng()*options.length)]
   r.selected=j
   assert(move(a,y,x,rng))
   assert(r.moves<10000)
   turns++
 }
 assert(!r.pieces.some(p=>canPlace(r.board,p)))
 assert.equal(a.classic,r.score)
 scores.push(r.score)
}
scores.sort((a,b)=>a-b)
console.log('1000 Runden, Züge',turns,'Punkte P50/P95/Max',scores[500],scores[950],scores[999])
const data=normalize({coins:10,gifts:{peek:3,undo:1},best:1234567},false)
assert.equal(normalize(data,false).coins,100)
const r=data.run=freshRun(rng),p={cells:[[0,0]],color:'#00eeff'}
r.board[0].fill(p.color);r.board[0][0]=null
r.pieces=[p,null,null];r.selected=0;r.upcoming=[p,p,p]
const frozen=structuredClone(r.upcoming)
const m=move(data,0,0,rng)
assert(m.perfect);assert.equal(m.gain,12740)
assert.deepEqual(r.pieces,frozen)
assert(undoMove(data));assert(!undoMove(data));assert.equal(data.best,1234567)
assert(data.run.assisted);assert.deepEqual(data.run.upcoming,frozen)
for(let i=0;i<200;i++){
 const code=(i%2?'W':'D')+i,a=eventStart(code),b=eventStart(code)
 while(a.run.selected!==-1){
  outer:for(let y=0;y<8;y++)for(let x=0;x<8;x++)if(eventStep(a,a.run.selected,y,x))break outer
 }
 for(const step of a.run.log)assert(eventStep(b,...step))
 assert.deepEqual(a,b)
}
console.log('OK Punkte, Serie, Migration, Vorschau, Rücknahme, 200 Turnierwiederholungen')
const html=fs.readFileSync(__dirname+'/demo55.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Function(script)
const fragment=(a,b)=>script.slice(script.indexOf(a),script.indexOf(b,script.indexOf(a)))
new Function('assert',source+fragment('function swapOne','function openRotate')+fragment('function fireBomb','function lineHints')+fragment('function businessDay','function endRound')+ `
const s=normalize({coins:0,gifts:{rotate:1,swap:1,bomb:1,erase:2,wipe:1}},false)
s.effects=false
const r=s.run=freshRun(seeded('test')),p=r.pieces[0]={cells:[[0,0],[0,1]],color:colors[1]}
assert(useRotation(s,0,p,90));assert(!useRotation(s,0,p,90))
const other=r.pieces[1];assert(swapOne(s,0,r.pieces[0],seeded('swap')));assert.equal(r.pieces[1],other)
assert(!swapOne(s,0,r.pieces[0]))
let stale=false,mainState=null,bomb={at:[0,0]}
const render=()=>{},say=render,feedback=render,sparkle=render,save=render
fireBomb();assert.equal(s.gifts.bomb,1)
for(let y=0;y<4;y++)for(let x=0;x<4;x++)r.board[y][x]=colors[0]
fireBomb();fireBomb();assert.equal(r.board.flat().filter(Boolean).length,7)
for(const vertical of [true,false]){bomb={single:true,vertical,at:[3,3]};fireBomb()}
assert.equal(r.board.flat().filter(Boolean).length,0)
assert(!wipeBoard(s));assert.equal(s.gifts.wipe,1)
r.board[0][0]=false;r.board[0][1]=colors[0]
assert(wipeBoard(s));assert(!wipeBoard(s));assert.equal(r.board[0][0],false)
assert.equal(s.stats.perfect,0);assert.equal(s.coins,0);assert.equal(r.score,0)
for(const k in costs)assert.equal(s.gifts[k],0)
assert(r.assisted)
const old=normalize({version:55,coins:0,run:{...r,assisted:undefined},best:765432},false)
assert(old.run.assisted);assert.equal(old.best,765432);assert.equal(old.coins,0)
const b=freshRun(seeded('block'))
b.board=b.board.map((row,y)=>row.map((_,x)=>(x+y)%2?colors[0]:null))
b.selected=0;b.pieces=[{cells:[[0,0]],color:colors[0]},null,null]
b.upcoming=[p,p,p];s.run=b
const blocked=move(s,0,0)
assert(blocked.end);assert.deepEqual(b.pieces,[p,p,p])
console.log('OK sechs Fähigkeiten, keine Leerungsprämie, Altrunde, blockierte Vorschau')
`)(assert)
