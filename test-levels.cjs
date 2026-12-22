const assert=require('node:assert/strict')
const {configure,complete}=require('./levels.cjs')
const source=require('node:fs').readFileSync(__dirname+'/demo55.html','utf8').split('<script>')[1].split('let audio;')[0]
const engine=new Function(source+';return {seeded,rectangle,colors,eventStart,eventStep,canPlace}')()
const puzzle=configure(engine)
let progress={},levels=0
for(const month of ['',...Array.from({length:12},(_,i)=>'2027-'+String(i+1).padStart(2,'0'))]){
 const max=month?50:500
 assert.equal(complete(progress,puzzle(2,month),5,3),progress)
 for(let n=1;n<=max;n++){
  const level=puzzle(n,month),e=engine.eventStart('L'+n),r=e.run
  r.board=level.board;r.limit=level.limit
  for(const [i,[y,x]] of level.solution.entries()){
   if(i%3===0){r.pieces=level.deck.slice(i,i+3);r.selected=0}
   assert(engine.eventStep(e,i%3,y,x),month+' '+n)
  }
  assert.equal(r.lines,level.count)
  assert(!r.board.flat().some(Boolean))
  assert.equal(complete(progress,level,r.lines,level.limit+1),progress)
  progress=complete(progress,level,r.lines,level.limit)
  const coins=progress.coins
  progress=complete(progress,level,r.lines,r.moves)
  assert.equal(progress.coins,coins)
  assert.equal(progress[month||'adventure'].stars[n],3)
  levels++
 }
 if(month)assert.equal(progress[month].awards.length,4)
 else assert.equal(progress.coins,1575)
}
assert.equal(progress.coins,2775)
assert.equal(Object.values(progress.adventure.stars).reduce((a,b)=>a+b,0),1500)
console.log('OK',levels,'Lösungswege, Sterne, Freischaltung, einmalige Prämien')
