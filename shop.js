const $=s=>document.querySelector(s), modal=$('dialog')
let favorites=new Set(), onlySaved=false, category='All'
try{favorites=new Set(JSON.parse(localStorage.formkit||'[]').filter(id=>catalog.some(p=>p.id===id)))}catch{}
function show(p){
 modal.querySelector('img').src='assets/'+p.id+'.jpg'
 $('#name').textContent=p.name+' · '+p.price
 modal.querySelector('small').textContent=p.type
 modal.querySelector('p').textContent=p.description
 const link=modal.querySelector('a')
 link.hidden=!p.url
 link.href=p.url
 modal.querySelector('strong').hidden=!!p.url
 modal.showModal()
}
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
function draw(){
 $('#saved span').textContent=favorites.size
 $('#saved').setAttribute('aria-pressed',onlySaved)
 $('#shop h2').textContent=onlySaved?'Saved items':category==='All'?'Shop all':category
 const grid=$('#grid')
 grid.replaceChildren()
 $('#filters').replaceChildren()
 for(const type of ['All',...new Set(catalog.map(p=>p.type))]){
  const btn=document.createElement('button')
  btn.textContent=type
  btn.setAttribute('aria-pressed',category===type)
  btn.onclick=()=>{category=type;draw();$('#filters [aria-pressed=true]').focus({preventScroll:true})}
  $('#filters').append(btn)
 }
 for(const p of catalog.filter(p=>(!onlySaved||favorites.has(p.id))&&(category==='All'||category===p.type))){
  const card=document.createElement('article')
  card.innerHTML='<button class="preview"><img alt=""><b></b><span></span><small></small></button><button class="like"><svg><use href="#heart"/></svg></button>'
  card.querySelector('img').src='assets/'+p.id+'.jpg'
  card.querySelector('b').textContent=p.name
  card.querySelector('span').textContent=p.price
  card.querySelector('small').textContent=p.type
  card.querySelector('.preview').onclick=()=>show(p)
  const like=card.querySelector('.like')
  like.setAttribute('aria-label','Save '+p.name)
  like.setAttribute('aria-pressed',favorites.has(p.id))
  like.onclick=()=>{
   favorites.has(p.id)?favorites.delete(p.id):favorites.add(p.id)
   try{localStorage.formkit=JSON.stringify([...favorites])}catch{}
   const n=[...grid.children].indexOf(card)
   draw()
   grid.children[n]?.querySelector('.like')?.focus({preventScroll:true})
  }
  grid.append(card)
 }
 if(!grid.children.length){
  grid.innerHTML='<div>No saved items here yet. <button><u>Browse all products</u></button></div>'
  grid.querySelector('button').onclick=()=>reset(false)
 }
}
function reset(saved){onlySaved=saved;category='All';draw()}
$('#saved').onclick=()=>{reset(!onlySaved);$('#shop').scrollIntoView()}
$('#browse').onclick=$('#shoplink').onclick=()=>reset(false)
draw()
