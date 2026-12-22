const assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/demo55.html','utf8')
const moduleSource=fs.readFileSync(__dirname+'/levels.cjs','utf8').replace('module.exports={configure,complete}','return {configure,complete}')
assert(html.includes(moduleSource),'Eingebetteter Levelbau entspricht der geprüften Quelle')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {adventureStart,adventureStep,adventureSettlement,adventureState,normalize}=new Function(js.split('let audio;')[0]+';return {adventureStart,adventureStep,adventureSettlement,adventureState,normalize}')()
let state=adventureState(),coins=1000
for(let n=1;n<=500;n++){
 const {level,data}=adventureStart(n)
 assert.equal(state.open,n)
 for(const [i,[y,x]] of level.solution.entries()){
  assert(adventureStep(data,level,i%3,y,x),'Level '+n+' Schritt '+i)
  if(data.run.selected===-1)break
 }
 assert(data.run.lines>=level.count)
 assert.equal(data.run.selected,-1)
 assert.equal(adventureStep(data,level,0,0,0),null)
 const result=adventureSettlement(state,coins,level,data.run)
 assert(result.won)
 assert.equal(result.state.stars[n],3)
 assert.equal(adventureSettlement(result.state,result.coins,level,data.run).coins,result.coins)
 // Simulate save and reload, then reconstruct the same deterministic field.
 const loaded=normalize({coins:result.coins,adventure:result.state},false)
 assert.equal(loaded.coins,result.coins)
 assert.deepEqual(loaded.adventure,result.state)
 state=loaded.adventure;coins=loaded.coins
 const replay=adventureStart(n)
 for(const step of data.run.log)assert(adventureStep(replay.data,replay.level,...step))
 assert.deepEqual(replay.data.run,data.run)
}
assert.equal(coins,2575)
assert.equal(Object.values(state.stars).reduce((a,b)=>a+b,0),1500)
const first=adventureStart(1)
const fail=adventureSettlement(adventureState(),1000,first.level,first.data.run)
assert.equal(fail.coins,1000);assert.equal(fail.won,false)
assert.equal(adventureState({stars:{1:3,3:3},open:500}).open,2)
console.log('OK 500 Abenteuerlevel durch tatsächlichen Adventure-Step, Wiederholung, Speicherstand, Prämien und 1500 Sterne')
