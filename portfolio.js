(()=>{const say=t
if(location.pathname.endsWith('galeria.html')){
let key=new URLSearchParams(location.search).get('work'),el=key&&/^\d+$/.test(key)&&document.querySelector('.entry.e'+key)
if(!el&&new URLSearchParams(location.search).get('cat')==='design'){
 if(key==='18'){location.replace(catLink(1)+'&work=18');return}
 const i=items[11].boards.findIndex(([id])=>typeof id==='number'&&String(id)===key)
 if(i>=0){document.querySelector('.e11').click();document.querySelectorAll('.sheets button')[i].click();document.querySelectorAll('.lang').forEach(a=>a.href+='&work='+key);return}
}
if(el){document.querySelectorAll('.lang').forEach(a=>a.href+='&work='+key);el.click()}return}
const dest=["https://www.instagram.com/p/DMKKZdJO9GT/","https://www.instagram.com/p/DMKLqzaunZc/","https://www.instagram.com/p/DMKPGGhutoX/","https://www.instagram.com/p/DMRkNw3t1DV/","https://www.instagram.com/p/DMRk8sKN9N9/","https://www.instagram.com/p/DMRluhPtPXq/","https://www.instagram.com/p/DMTPZvguTIC/","https://www.instagram.com/p/Bil4BcLHg-T/"]
let work=j=>catLink(items[j].c)+'&work='+j
const posts=[
 [
  "Character Art",
  "Character Art",
  "Construção e rigging de personagem",
  "Character modeling and rigging",
  "Super-heróis modelados poly-by-poly no Maya a partir de model sheets. Após a abertura de UVs, texturas e materiais no Substance 3D Painter, rigging com Mixamo e controladores com HumanIK no Maya.",
  "Superheroes modeled poly by poly in Maya from model sheets. After UV unwrapping, textures and materials in Substance 3D Painter, rigging with Mixamo and HumanIK controls in Maya."
 ],
 [
  "VFX e composição",
  "VFX and compositing",
  "Da escultura à composição",
  "From sculpting to compositing",
  "Escultura, retopologia, UVs, texturas, iluminação e câmera com ZBrush, 3ds Max, Substance 3D Painter e Arnold. A mesclagem dos passes de render e o Shadow Matte integram o dinossauro a um bosque gerado por IA no Photoshop.",
  "Sculpting, retopology, UVs, texturing, lighting and camera work with ZBrush, 3ds Max, Substance 3D Painter and Arnold. Blended render passes and Shadow Matte place the dinosaur in an AI-generated forest image created in Photoshop."
 ],
 [
  "Escultura digital",
  "Digital sculpting",
  "Creature Design e anatomia",
  "Creature design and anatomy",
  "Estudos de anatomia, proporções e volumes no ZBrush para desenvolver o conceito de uma criatura alada.",
  "Studies of anatomy, proportions and volume in ZBrush for a winged creature concept."
 ],
 [
  "Character Art",
  "Character Art",
  "Modelagem facial e Morph Targets",
  "Facial modeling and morph targets",
  "Modelagem poly-by-poly da cabeça, abertura de UVs, criação de morph targets e cabelo com hair cards. Renderização com Arnold no 3ds Max.",
  "Poly-by-poly head modeling, UV unwrapping, morph targets and hair cards. Rendered with Arnold in 3ds Max."
 ],
 [
  "Look Development e direção de fotografia",
  "Look development and cinematography",
  "Escultura e direção de fotografia",
  "Sculpting and cinematography",
  "Escultura digital e texturização no ZBrush, retopologia e materiais no 3ds Max. Estudos de iluminação, direção de fotografia e renderização.",
  "Digital sculpting and texturing in ZBrush, retopology and materials in 3ds Max. Studies in lighting, cinematography and rendering."
 ],
 [
  "Rigging",
  "Rigging",
  "Rigging de personagem",
  "Character rigging",
  "Escultura do coelho no ZBrush, retopologia e abertura de UVs no Maya, texturização no Photoshop e criação do rig e dos controladores no Maya.",
  "Rabbit sculpted in ZBrush, retopologized and UV unwrapped in Maya, then textured in Photoshop. Rig and controls built in Maya."
 ],
 [
  "Arte tradicional",
  "Traditional art",
  "Estudos de anatomia e volume",
  "Anatomy and volume studies",
  "Estudos de rostos, anatomia e volumes em desenho e escultura manual com plastilina.",
  "Studies of faces, anatomy and volume through drawing and hand-sculpting in plasticine."
 ],
 [
  "Animação Stop Motion",
  "Stop-motion animation",
  "Desenvolvimento para Stop Motion",
  "Development for stop motion",
  "Escultura manual de personagem para um projeto de animação Stop Motion.",
  "A character sculpted by hand for a stop-motion animation project."
 ]
]
const cards=posts.map(([cat,category,pt,en,desc,description],i)=>{
 const video=i!==7
 const icon=video?'<path fill="currentColor" d="M5 2v16l13-8z"/>':'<path fill="none" stroke="currentColor" stroke-width="1.6" d="M2 2h12v12H2zM6 18h12V6"/>'
 const action=video?say('Assistir','Watch'):say('Ver carrossel','View carousel')
 return `<a target="_blank" rel="noopener noreferrer" href="${dest[i]}" aria-describedby="process-${i}" aria-label="${say(pt,en)} · ${action} ${say('no Instagram','on Instagram')}"><div class="frame"><img data-late="instagram/${i+1}.png" alt="" loading="lazy"></div><small>${say(cat,category)}</small><b>${say(pt,en)}</b><p id="process-${i}">${say(desc,description)}</p><span><svg aria-hidden="true" viewBox="0 0 20 20">${icon}</svg>${action} ↗</span></a>`
}).join('')
document.querySelector('#portfolio .wrap').insertAdjacentHTML('beforeend',`<div class="extra" id="processos"><div class="spread"><h3>${say('Por trás da criação','Behind the work')}</h3>${ext('https://www.instagram.com/viktorguerra.art/','Instagram · @viktorguerra.art')}</div><p>${say('Do desenho ao rig, acompanhe os processos de Viktor Guerra no Instagram.','From sketch to rig, follow Viktor Guerra’s creative process on Instagram.')}</p><div class="processgrid">${cards}</div></div>`)
})()
