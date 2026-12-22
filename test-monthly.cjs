const assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/demo55.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {monthlyKey,levelState,monthlyState,adventureStart,adventureStep,adventureSettlement,normalize}=new Function(js.split('let audio;')[0]+';return {monthlyKey,levelState,monthlyState,adventureStart,adventureStep,adventureSettlement,normalize}')()
for(const [date,expected] of [
 ['2027-01-01T01:59:59Z','2026-12'],['2027-01-01T02:00:00Z','2027-01'],
 ['2027-07-01T00:59:59Z','2027-06'],['2027-07-01T01:00:00Z','2027-07']
])assert.equal(monthlyKey(new Date(date)),expected)
let save=normalize({coins:1000,adventure:{stars:{1:3}},monthlyEvents:{'2026-12':{stars:{1:2}}}},false)
const originalAdventure=JSON.stringify(save.adventure)
for(let m=1;m<=12;m++){
 const month='2027-'+String(m).padStart(2,'0')
 let state=levelState(null,month)
 const before=save.coins
 for(let n=1;n<=50;n++){
  assert.equal(state.open,n)
  const {level,data}=adventureStart(n,month)
  for(const [i,[y,x]] of level.solution.entries()){
   assert(adventureStep(data,level,i%3,y,x),month+' '+n+' '+i)
   if(data.run.selected===-1)break
  }
  assert.equal(data.run.selected,-1)
  if(n>1)assert.equal(adventureSettlement(levelState(null,month),save.coins,level,data.run).won,false)
  const result=adventureSettlement(state,save.coins,level,data.run)
  assert(result.won)
  assert.equal(result.state.stars[n],3)
  assert.equal(result.reward,n===50?100:0)
  assert.equal(adventureSettlement(result.state,result.coins,level,data.run).coins,result.coins)
  const replay=adventureStart(n,month)
  for(const step of data.run.log)assert(adventureStep(replay.data,replay.level,...step))
  assert.deepEqual(replay.data.run,data.run)
  save=normalize({...save,coins:result.coins,monthlyEvents:{...save.monthlyEvents,[month]:result.state}},false)
  state=save.monthlyEvents[month]
  assert.deepEqual(state,result.state)
 }
 assert.equal(save.coins,before+100)
 assert.equal(Object.values(state.stars).reduce((a,b)=>a+b,0),150)
 assert.deepEqual(state.awards,['Fortschritt','Silber','Gold','Monthly Edition '+month])
 assert.equal(JSON.stringify(save.adventure),originalAdventure)
 assert.equal(save.monthlyEvents['2026-12'].stars[1],2)
}
assert.equal(save.coins,2200)
assert.equal(Object.keys(save.monthlyEvents).length,13)
assert.deepEqual(monthlyState({'bad':{},'2027-13':{}}),{})
assert.equal(levelState({stars:{1:3,3:3},open:50},'2027-01').open,2)
const first=adventureStart(1,'2027-01')
assert.equal(adventureSettlement(levelState(null,'2027-01'),1000,first.level,first.data.run).won,false)
console.log('OK 600 Monatslevel, 48 Auszeichnungen, 1200 Coins, Monatswechsel, getrennte und wiederherstellbare Speicherstände, keine Doppelprämien')
