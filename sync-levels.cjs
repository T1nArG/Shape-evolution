// Aktualisiert den eingebetteten Levelbau aus der einzigen bearbeiteten Quelle.
const fs=require('node:fs'),p=__dirname+'/demo55.html'
const source=fs.readFileSync(__dirname+'/levels.cjs','utf8').replace('module.exports={configure,complete}','return {configure,complete}')
const html=fs.readFileSync(p,'utf8')
const start='// BEGIN GENERATED LEVEL MODULE',end='// END GENERATED LEVEL MODULE'
if(html.split(start).length!==2||html.split(end).length!==2)throw Error('Levelmarker fehlen oder sind doppelt')
fs.writeFileSync(p,html.slice(0,html.indexOf(start))+start+'\nconst levelModule=(()=>{\n'+source+'\n})();\n'+end+html.slice(html.indexOf(end)+end.length))
