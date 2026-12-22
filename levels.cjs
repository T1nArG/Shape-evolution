// Interner Levelbau. Nutzt dieselbe Feld- und Figurenlogik wie der Spielkern.
// Der Kalenderschlüssel muss beim Onlineeinsatz vom Server kommen.
const bands=[25,100,200,300,400,475,500]
const prizes=new Map([[25,25],[50,50],[100,100],[200,200],[300,300],[400,400],[500,500]])
function configure({seeded,rectangle,colors}){
 return function puzzle(n,month=''){
  if(!Number.isInteger(n)||n<1||n>(month?50:500)||typeof month!=='string'||(month&&!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)))throw RangeError('Level oder Monat ungültig')
  const level=month?n*10:n,stage=bands.findIndex(max=>level<=max)
  const random=seeded((month||'A')+'/'+n),board=Array.from({length:8},()=>Array(8).fill(null)),deck=[],solution=[]
  const count=stage+1,horizontal=random()<.5,rows=[0,1,2,3,4,5,6,7]
  // Die Vorlage lässt eine Zeile oder Spalte als Puffer frei.
  for(let line=0;line<count;line++){
   const y=rows.splice(Math.floor(random()*rows.length),1)[0]
   const gap=1+Math.floor(random()*2),first=1+Math.floor(random()*(6-gap))
   let start=Math.floor(random()*(gap+1))
   for(let i=0;i<8;i++)if(i<start||i>=start+8-gap){
    const [r,c]=horizontal?[y,i]:[i,y];board[r][c]=colors[i%colors.length]
   }
   for(const size of [first,8-gap-first]){
    solution.push(horizontal?[y,start]:[start,y])
    deck.push({cells:rectangle(horizontal?1:size,horizontal?size:1),color:colors[deck.length%colors.length]})
    start+=size
   }
  }
  const limit=deck.length+2
  while(deck.length<limit+3)deck.push({cells:rectangle(2,2),color:colors[deck.length%colors.length]})
  return {board,deck,solution,stage,count,limit,n,month}
 }
}
function complete(progress,level,lines,moves){
 const {n,limit,count,month}=level
 if(!Number.isInteger(lines)||!Number.isInteger(moves)||moves<1||moves>limit||lines<count)return progress
 const key=month||'adventure',prev=progress[key]||{open:1,stars:{},awards:[]}
 if(n>prev.open)return progress
 const stars={...prev.stars,[n]:Math.max(prev.stars[n]||0,Math.min(3,1+limit-moves))}
 const awards=prev.awards.slice()
 let coins=0
 if(!prev.stars[n]){
  if(month){
   const badge=({10:'Fortschritt',25:'Silber',40:'Gold',50:'Monthly Edition '+month})[n]
   if(badge)awards.push(badge)
   if(n===50)coins=100
  }else{
   coins=prizes.get(n)||0
   if(n===500)awards.push('Adventure Master')
  }
 }
 return {...progress,coins:(progress.coins||0)+coins,[key]:{open:Math.min(month?50:500,Math.max(prev.open,n+1)),stars,awards}}
}
module.exports={configure,complete}
