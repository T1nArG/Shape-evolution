const assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/demo55.html','utf8')
const js=html.split('<script>')[1].split('</script>')[0]
new Function(js)
const {designCatalog,coinPacks,rarityPrices,normalize,designQuote,designPurchase,designOwned}=new Function(js.split('let audio;')[0]+';return {designCatalog,coinPacks,rarityPrices,normalize,designQuote,designPurchase,designOwned}')()
assert.equal(Object.keys(designCatalog).length,50)
for(const kind of ['block','background'])for(let tier=0;tier<5;tier++){
 const entries=Object.values(designCatalog).filter(x=>x.kind===kind&&x.tier===tier)
 assert.equal(entries.length,5);assert(entries.every(x=>x.price===rarityPrices[tier]))
}
assert.deepEqual(coinPacks,[[1000,99],[3500,299],[6500,499],[14000,999],[30000,1999],[80000,4999]])
const legacy=normalize({coins:4321,theme:'galaxy',owned:['ruby'],extras:['sun52'],champion:true},false)
assert.equal(legacy.coins,4321)
assert.equal(legacy.theme,'galaxy');assert.equal(legacy.background,'galaxy')
for(const kind of ['block','background'])for(const k of ['classic','ruby','galaxy','sun52','champion'])assert(designOwned(legacy,kind+':'+k))
assert.deepEqual(normalize(legacy,false).designOwned,legacy.designOwned)
let s=normalize({coins:10000,designVersion:1,designOwned:['block:wood']},false)
assert.equal(designQuote(s,'block:royal').deficit,5000)
assert.deepEqual(designQuote(s,'block:royal').pack,[6500,499])
assert.equal(designPurchase(s,'block:royal'),null)
assert.equal(designPurchase(s,'block:wood'),null)
assert.equal(designQuote(s,'block:milestone0'),null)
assert.equal(designQuote(s,'royal-set').price,25000)
s={...s,coins:25000}
let single=designPurchase(s,'block:royal')
assert.equal(s.coins,25000);assert.equal(single.coins,10000)
assert.equal(designQuote(single,'royal-set').price,10000)
let set=designPurchase(single,'royal-set')
assert.equal(set.coins,0);assert(designOwned(set,'background:royal'));assert.equal(designQuote(set,'royal-set').price,0);assert.equal(designPurchase(set,'royal-set'),null)
assert.equal(designPurchase({...s,coins:24999},'royal-set'),null)
assert.equal(designPurchase(s,'royal-set').coins,0)
let all=normalize({coins:1000000,designVersion:1},false),total=0
for(const [id,d] of Object.entries(designCatalog)){
 const next=designPurchase(all,id);assert(next);assert.equal(next.coins,all.coins-d.price);total+=d.price
 assert.equal(designPurchase(next,id),null)
 all=normalize(next,false)
}
assert.equal(all.coins,1000000-total);assert.equal(all.designOwned.length,52)
for(const block of Object.values(designCatalog).filter(d=>d.kind==='block'))for(const bg of Object.values(designCatalog).filter(d=>d.kind==='background')){
 const combined=normalize({...all,theme:block.key,background:bg.key},false)
 assert.equal(combined.theme,block.key);assert.equal(combined.background,bg.key)
}
const mixed=normalize({...all,theme:'wood',background:'royal',designFavorites:['block:wood','bad','block:wood']},false)
assert.equal(mixed.theme,'wood');assert.equal(mixed.background,'royal');assert.deepEqual(mixed.designFavorites,['block:wood'])
console.log('OK 50 Katalogartikel, 625 Kombinationen, 6 Pakete, Royal-Gold-Restpreis, Migration, Fehlbeträge, keine Doppelkäufe, Guthaben und Favoriten')
