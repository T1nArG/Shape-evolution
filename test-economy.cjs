// Isoliertes Planungsmodell. Keine Spielkonten, Bezahlungen oder Videoaufrufe.
const assert=require('node:assert/strict')
const src=require('node:fs').readFileSync(__dirname+'/demo55.html','utf8').split('<script>')[1].split('let audio;')[0]
const {seeded,costs}=new Function(src+';return {seeded,costs}')()
const categories=[[77,20,3,0,0,0,0],[65,25,4,3,2,1,0],[50,25,5,5,7,5,3]]
const prices=[500,1500,3000,7500,15000]
const bands=[[50,100],[101,150],[151,200],[201,250],[251,300]]
function choose(weights,rng){
 let v=rng()*100
 for(let i=0;i<weights.length;i++)if((v-=weights[i])<0)return i
 throw Error('Unvollständige Gewichte')
}
function draw(mode,rng,owned){
 const kind=choose(categories[mode],rng),factor=[1,2,4][mode]
 if(!kind){
  const [min,max]=bands[choose([50,25,15,7,3],rng)]
  return {kind,coins:factor*(min+Math.floor(rng()*(max-min+1)))}
 }
 if(kind===1){
  const count=(choose([60,30,10],rng)+1)*factor
  return {kind,tools:Array.from({length:count},()=>Math.floor(rng()*6))}
 }
 const tier=kind-2
 if(owned[tier]===10)return {kind,coins:prices[tier]/5,duplicate:true}
 owned[tier]++
 return {kind,design:true}
}
for(let m=0;m<3;m++){
 const rng=seeded('draw/'+m),counts=Array(7).fill(0)
 for(let i=0;i<100000;i++){
  const v=draw(m,rng,[0,0,0,0,0]);counts[v.kind]++
  assert(v.coins>0||v.tools?.length||v.design)
 }
 counts.forEach((n,i)=>assert(categories[m][i]?Math.abs(n/1000-categories[m][i])<.6:n===0))
 console.log('Ziehungen',m,counts.join('/'))
}
for(let i=2;i<7;i++){
 const x=draw(2,()=> (categories[2].slice(0,i).reduce((a,b)=>a+b,0)+.1)/100,[10,10,10,10,10])
 assert(x.duplicate&&x.coins===prices[i-2]/5)
}
for(const mode of [0,1,2]){
 const samples={30:[],90:[],365:[]}
 for(let player=0;player<200;player++){
  const rng=seeded('model/'+player),owned=[1,0,0,0,0],tools=[0,1,1,0,1,0]
  let coins=1000,income=0,spent=0,duplicates=0
  for(let day=1;day<=365;day++){
   let gain=25+(day%7===0?105+10:0)+(day===10?250:0)+(day===11?250:0)
   gain+=({1:5,10:10,30:20,90:30,180:50,365:100})[day]||0
   gain+=({25:25,50:50,100:100,200:200,300:300})[day]||0
   if(mode===2&&day%30===1)gain+=1000
   for(const option of [[0],[0,1,1],[0,1,1,2]][mode]){
    const result=draw(option,rng,owned)
    gain+=result.coins||0
    for(const t of result.tools||[])tools[t]++
    if(result.duplicate)duplicates++
   }
   coins+=gain;income+=gain
   const t=Math.floor(rng()*6),price=Object.values(costs)[t]
   if(tools[t])tools[t]--
   else if(coins>=price){coins-=price;spent+=price}
   if(day%7===0){
    const tier=prices.findIndex((p,j)=>owned[j]<10&&p<=coins)
    if(tier!==-1){owned[tier]++;coins-=prices[tier];spent+=prices[tier]}
   }
   assert(coins>=0&&coins===1000+income-spent)
   if(samples[day])samples[day].push([coins,income,spent,duplicates,owned.reduce((a,b)=>a+b,0)])
  }
 }
 for(const [day,rows] of Object.entries(samples))
  console.log(mode,day,rows[0].map((_,i)=>(rows.reduce((sum,row)=>sum+row[i],0)/rows.length).toFixed(1)).join(' / '))
}
