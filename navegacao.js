(()=>{
const names=['Ferrugem','Além do Render','Truck Lab','Skybreak','I.R.I.S.','Aqua Rush','Cookie VivaBem','Meu Financeiro'],lang0=location.search.includes('lang=en')?'en':'pt',say=(a,b)=>lang0==='pt'?a:b,link=i=>'../../'+paginaEstudo(i,lang0),idx=estudos.indexOf(location.pathname.split('/').at(-2))
if(idx>=0){
let prev=(idx+7)%8,next=(idx+1)%8
document.body.insertAdjacentHTML('beforeend','<div class="hubbar" role="navigation" aria-label="'+say('Estudos de caso','Case studies')+'"><a href="'+link(prev)+'">← '+names[prev]+'</a><a href="../../index.html?lang='+lang0+'#projetos">Guilda CG · 0'+(idx+1)+' / 08</a><a href="'+link(next)+'">'+names[next]+' →</a></div>')
}
})()

function pausarMidia() {
  document.querySelectorAll('video,audio').forEach(media=>media.pause())
}
window.addEventListener('pagehide',pausarMidia)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pausarMidia()})
