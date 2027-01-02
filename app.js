const $=s=>document.querySelector(s), dialog=$('dialog'),article=$('article'),main=$('main'),nav=$('nav')
let en=localStorage.locale!=='ru',filter=0,project,slide
const tr=(ru,eng)=>en?eng:ru
const paths=[
'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
'M3 13 13 3h6l2 2v6L11 21z M16 8h.1',
'M2 4h20v13H2z M12 17v4 M8 21h8',
'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',
'M4 8h16l1 13H3z M9 10V6a3 3 0 0 1 6 0v4',
'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
'M4 12h16m-7-7 7 7-7 7','M5 19 19 5M6 5h13v13','M12 3v18m-7-7 7 7 7-7','M8 10l4 4 4-4',
'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
'M20 12H4m7 7-7-7 7-7']
const icon=i=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slugs=portfolioData.map((p,i)=>/^[a-z0-9-]+$/.test(p.slug)?p.slug:'item-'+i)
const featured=portfolioData.flatMap((p,i)=>p.featured?[i]:[]).slice(0,3)
const projects=portfolioData.map(p=>[p.title,p.categories,p.description,p.translation,
 /^https:\/\/www\.behance\.net\/gallery\/[0-9]+(?:\/[a-zA-Z0-9_%.-]+)?$/.test(p.link)?p.link:''])
const images=i=>portfolioData[i].slides.filter(name=>/^[a-z0-9_-]+\.(webp|png|jpe?g)$/i.test(name)).map(name=>typeof draft==="object"&&draft.urls[name]||name)
const page=$('#page'),tg='https://t.me/senwatashi',mail='konstantin.chigintcev@gmail.com'
const order=[...featured,...projects.map((_,i)=>i).filter(i=>!featured.includes(i))]
const skills=()=>tr(
 ['Айдентика','UI/UX-дизайн','Визуальные коммуникации','Рекламная графика','Дизайн упаковки','Инфографика'],
 ['Brand identity','UI/UX design','Visual communication','Advertising graphics','Packaging design','Infographics'])
const toolsList=()=>['Figma','Adobe Photoshop','Adobe Illustrator',tr('AI-инструменты','AI tools')]
const tags=items=>`<ul class="tagList">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`
const title=i=>escapeText(tr(portfolioData[i].title,portfolioData[i].english))
const blurb=i=>escapeText(projects[i][en?3:2])
const write=()=>`<a class="primary" href="${tg}" target="_blank" rel="noopener noreferrer">${tr('Написать в Telegram','Message on Telegram')} ${icon(7)}</a>`
const all=()=>`<a class="primary" data-all href="#projects">${tr('Все проекты','All projects')} ${icon(6)}</a>`
const settings=()=>`<footer><button id="lang">${en?'EN':'RU'}</button><button id="theme"></button></footer>`
const cv=()=>`<button data-cv>${tr('Резюме','Résumé')}</button>`
function cover(i){
 return `<a class="cover" href="#project/${slugs[i]}" data-id="${i}" aria-label="${title(i)} · ${blurb(i)}">${images(i)[0]?`<img loading="lazy" decoding="async" src="${images(i)[0]}" alt="">`: ""}<span>${title(i)} ${icon(7)}</span></a>`
}
function home(){
 const labels=tr(['Все','Айдентика и брендинг','UI/UX','Промо и соцсети','Карточки товаров','Другие проекты'],['All','Brand identity','UI/UX','Social & promo','Product listings','Other projects'])
 const b=bios[+en]
 page.innerHTML=`<div class="mast">
 <a class="send" href="${tg}" target="_blank" rel="noopener noreferrer">Telegram ${icon(7)}</a>
 <div class="sections" role="navigation" aria-label="${tr('Разделы','Navigation')}"><a data-all href="#projects">${tr('Все проекты','All projects')}</a><a href="#about">${tr('Обо мне','About')}</a><a href="#contacts">${tr('Контакты','Contact')}</a></div>${settings()}</div>
 <div id="welcome">
 <img class="portrait" fetchpriority="high" src="ava.png?v=19" width="96" height="96" alt="">
 <h1>${b.title}</h1>
 <p>${b.intro}</p>
 <div class="actions">${all()}${cv()}</div>
 </div>
 <div id="works">
 <div class="workHead"><h2 tabindex="-1"></h2><button class="fold" hidden>${tr('Свернуть','Collapse')} ↑</button></div>
 <div id="categories" role="group" aria-label="${tr('Фильтр по направлению','Filter by category')}" hidden>${labels.map((label,i)=>`<button data-filter="${i}">${label}</button>`).join('')}</div>
 <div class="showreel" id="gallery">${order.map(cover).join('')}</div>
 <button id="moreWorks" aria-controls="gallery categories"></button>
 </div>
 <div id="about"><div class="profile"><div>
 <h2>${tr('Обо мне','About me')}</h2>
 <p>${tr('Работаю с проектами разного масштаба, от отдельных рекламных материалов до комплексного оформления брендов и разработки сайтов. Есть опыт работы в электронной коммерции, спортивной и развлекательной индустриях','My projects range from individual ads to full brand identities and websites. I’ve worked in e-commerce, sports and entertainment')}</p>
 <p>${tr('В работе уделяю особое внимание композиции, типографике и структуре информации. Разрабатываю новые визуальные концепции и развиваю существующий дизайн, сохраняя его последовательность в разных форматах','I pay close attention to composition, typography and how information is organised. I develop new visual concepts and build on existing designs to keep them consistent across formats')}</p>
 <div class="expertise">
 <div class="switcher" role="tablist" aria-label="${tr('Компетенции','Expertise')}">
 <button role="tab" id="skillsTab" aria-controls="skillsPane" aria-selected="true">${tr('Компетенции','Expertise')}</button>
 <button role="tab" id="toolsTab" aria-controls="toolsPane" aria-selected="false" tabindex="-1">${tr('Инструменты','Tools')}</button></div>
 <div class="tagPanels">
 <div role="tabpanel" id="skillsPane" aria-labelledby="skillsTab">${tags(skills())}</div>
 <div role="tabpanel" id="toolsPane" aria-labelledby="toolsTab" aria-hidden="true">${tags(toolsList())}</div></div></div>
 <button id="moreCV" data-cv>${tr('Открыть резюме','View résumé')} ${icon(6)}</button></div>
 <div class="career"><h2>${b.work}</h2>${b.jobs.map(([d,n,r],i)=>`<div><strong>${n}</strong><span>${i===2?tr('Проектная работа','Project-based work'):r}</span><small>${d}</small></div>`).join('')}</div></div></div>
 <div id="contacts"><div class="reach"><h2>${tr('Контакты','Contact')}</h2>
 <p>${tr('Открыт к предложениям о работе и проектному сотрудничеству','Open to job offers and freelance projects')}</p></div><div class="contactLinks">
 <a class="handle" target="_blank" rel="noopener noreferrer" href="${tg}">Telegram · @senwatashi ${icon(7)}</a>
 <div class="address"><a href="mailto:${mail}">${mail}</a><button id="copy" aria-label="${tr('Скопировать почту','Copy email')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 5Q16 3 13 3H6Q3 3 3 6V13Q3 16 5 16"/></svg></button></div><small role="status"></small></div>
 <div class="endline"><span>${b.title}</span><a href="#privacy">${tr("Конфиденциальность","Privacy")}</a><a href="#welcome">${tr('Наверх','Top')} ↑</a></div></div>`
 const tabs=[...page.querySelectorAll('.switcher button')]
 function selectTab(active){
  for(const tab of tabs){
   const selected=active===tab
   tab.setAttribute('aria-selected',selected)
   tab.tabIndex=selected?0:-1
   document.getElementById(tab.getAttribute('aria-controls')).setAttribute('aria-hidden',String(!selected))
  }
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>selectTab(tab)
  tab.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return
   e.preventDefault()
   const next=tabs[e.key==='Home'?0:e.key==='End'?1:1-i]
   selectTab(next);next.focus({preventScroll:true})
  }
 })
 $('#copy').onclick=async()=>{const s=$('.contactLinks small');try{await navigator.clipboard.writeText(mail);s.textContent=tr('Адрес скопирован','Copied')}catch{s.textContent=mail}setTimeout(()=>s.textContent='',2400)}
}
const keys=['all','branding','ui-ux','promo','products','other']
const route=i=>i<0?'#works':i?'#projects/'+keys[i]:'#projects'
const overlayHash=k=>['resume','privacy'].includes(k)?'#'+k:'#project/'+k
function category(){
 const hash=history.state?.background||location.hash
 if(hash==='#projects')return 0
 return hash.startsWith('#projects/')?keys.indexOf(hash.slice(10)):-1
}
function migrate(){
 const q=new URLSearchParams(location.search)
 if(!q.has('category')&&!q.has('project'))return
 const k=q.get('project'),i=q.has('category')?Math.max(0,keys.indexOf(q.get('category'))):-1
 const valid=slugs.includes(k)||k==='resume'
 history.replaceState(valid?{background:route(i)}:null,'',location.pathname+(valid?overlayHash(k):route(i)))
}
function revealCategory(){
 const menu=$('#categories'),active=menu.querySelector('[aria-pressed=true]')
 if(menu.hidden||!active||menu.scrollWidth<=menu.clientWidth)return
 const rect=active.getBoundingClientRect(),bounds=menu.getBoundingClientRect()
 if(rect.left<bounds.left+4||rect.right>bounds.right-4)
  menu.scrollLeft+=rect.left-bounds.left-(menu.clientWidth-rect.width)/2
}
function updateGallery(){
 const expanded=category()>=0
 filter=Math.max(0,category())
 const toggle=$('#moreWorks')
 toggle.hidden=!expanded&&projects.length<=featured.length
 $('#works').classList.toggle('expanded',expanded)
 $('.workHead h2').textContent=expanded?tr('Все проекты','All projects'):tr('Избранные проекты','Selected projects')
 $('.fold').hidden=$('#categories').hidden=!expanded
 toggle.setAttribute('aria-expanded',expanded)
 toggle.innerHTML=(expanded?tr('Свернуть','Show less'):tr('Показать ещё','Show more'))+icon(8)
 page.querySelectorAll('[data-filter]').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===filter))
 page.querySelectorAll('.cover').forEach(card=>{
  const i=Number(card.dataset.id)
  card.hidden=expanded?!!filter&&!projects[i][1].includes(filter):!featured.includes(i)
  card.href=overlayHash(slugs[i])
 })
 revealCategory()
}
function changeGallery(index,action){
 const works=$('#works'), grid=$('#gallery')
 const bottom=action==='foldBottom'
 const anchor=bottom?$('#moreWorks'):grid
 const previousTop=anchor.getBoundingClientRect().top
 works.classList.toggle('just-folded',index<0)
 if(location.hash!==route(index))history.pushState(null,'',route(index))
 updateGallery()
 if(bottom){
  // Keep the replacement button and the section below it at the same screen position.
  const shift=anchor.getBoundingClientRect().top-previousTop
  if(shift)window.scrollBy({top:shift,behavior:'instant'})
  return
 }
 if(action==='foldTop'){
  $('.workHead h2').focus({preventScroll:true})
  return
 }
 if(action==='expand'){
  // Compensate only for the filters inserted above the existing covers.
  const shift=grid.getBoundingClientRect().top-previousTop
  if(shift)window.scrollBy({top:shift,behavior:'instant'})
  const firstNew=grid.children[featured.length]
  if($('#moreWorks').matches(':focus-visible'))firstNew?.focus({preventScroll:true})
  else $('#moreWorks').blur()
  return
 }
 if(action==='filter'){
  const menu=$('#categories')
  const offset=grid.getBoundingClientRect().top-$('.mast').getBoundingClientRect().bottom-menu.offsetHeight-parseFloat(getComputedStyle(menu).marginBottom)
  if(offset<0)window.scrollBy({top:offset,behavior:'auto'})
  return
 }
 $('.workHead h2').focus({preventScroll:true})
 works.scrollIntoView({block:'start'})
}
function bindGallery(){
 updateGallery()
 $('#moreWorks').onclick=()=>$('#categories').hidden?changeGallery(0,'expand'):changeGallery(-1,'foldBottom')
 $('.fold').onclick=()=>changeGallery(-1,'foldTop')
 page.querySelectorAll('[data-all]').forEach(a=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return
  e.preventDefault();changeGallery(0,'navigate')
 })
 page.querySelectorAll('[data-filter]').forEach((btn,i)=>btn.onclick=()=>{if(i!==filter)changeGallery(i,'filter')})
}
// Resume proximity snapping only after the user leaves the gallery.
window.addEventListener('scroll',()=>{
 const folded=$('#works.just-folded')
 if(!folded)return
 const bounds=folded.getBoundingClientRect()
 if(bounds.bottom<0||bounds.top>innerHeight)folded.classList.remove('just-folded')
},{passive:true})
window.addEventListener('resize',revealCategory)
const scheme=matchMedia('(prefers-color-scheme:dark)')
function theme(){
 const dark=localStorage.mode?localStorage.mode==='dark':scheme.matches
 document.documentElement.classList.toggle('dark',dark)
 $('#theme').innerHTML=icon(dark?11:10)
 $('#theme').ariaLabel=tr('Сменить тему','Switch theme')

}
function render(){
 document.documentElement.lang=en?'en':'ru'
 document.title=bios[+en].title+' · '+tr('Портфолио','Portfolio')
 document.querySelector('meta[name="description"]').content=bios[+en].intro
 page.className='folio'
 home()
 bindGallery()
 theme()
 $('#theme').onclick=()=>{localStorage.mode=document.documentElement.classList.contains('dark')?'light':'dark';theme()}
 $('#lang').onclick=()=>{en=!en;localStorage.locale=en?'en':'ru';render();$('#lang').focus({preventScroll:true})}
 $('#closeBtn').ariaLabel=tr('Закрыть','Close')
 $('a[href="#privacy"]').onclick=e=>{e.preventDefault();show('privacy',e.currentTarget)}
 page.querySelectorAll('[data-cv]').forEach(btn=>btn.onclick=()=>show('resume',btn))
 page.querySelectorAll('[data-id]').forEach(a=>a.onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey)return
  e.preventDefault();show(slugs[a.dataset.id],a)
 })
}
scheme.onchange=theme
let opener
function show(key,el){
 opener=el
 history.pushState({overlay:true,background:location.hash||'#welcome'},'',overlayHash(key))
 sync()
}
function dismiss(){
 if(history.state?.overlay){history.back();return}
 const dest=history.state?.background||(location.hash==='#privacy'?'#contacts':location.hash==='#resume'?'#about':'#projects')
 history.replaceState(null,'',dest);updateGallery();sync();scrollRoute()
}
function scrollRoute(){
 const target=category()>=0?'works':location.hash.slice(1)
 if(['works','about','contacts','welcome'].includes(target))document.getElementById(target)?.scrollIntoView({behavior:'instant'})
}
function sync(){
 const hash=location.hash.slice(1)
 const key=hash.startsWith('project/')?hash.slice(8):['privacy','resume'].includes(hash)?hash:null
 if(dialog.open)dialog.close()
 if(!key){
 if(opener?.isConnected)opener.focus({preventScroll:true})
 opener=null
 return
 }
 project=slugs.indexOf(key)
 if(key==='privacy'){
 dialog.onkeydown=null;dialog.className='cv'
 article.innerHTML='<div class="paper"><h2>'+tr('Конфиденциальность','Privacy')+'</h2>'+tr([
 'На сайте нет форм заявок, рекламных пикселей и счётчиков аналитики. Выбранные язык и тема сохраняются в браузере, пока вы не очистите данные сайта',
 'Сайт размещён на GitHub Pages. GitHub записывает IP-адреса посетителей для обеспечения безопасности. Подробнее в <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">политике GitHub</a>',
 'Ссылки на Telegram и Behance открывают сторонние сервисы. Кнопка копирования записывает в буфер обмена только мой адрес почты',
 'По вопросам обработки данных и удаления переписки можно написать мне: Константин Чигинцев, '
 ],[
 'This site has no enquiry forms, tracking pixels or analytics. Your language and theme preferences stay in your browser until you clear site data',
 'GitHub Pages hosts this site. GitHub logs visitor IP addresses for security. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>',
 'Telegram and Behance links open external services. The copy button only writes my email address to your clipboard',
 'For privacy questions or to request deletion of correspondence, contact Konstantin Chigintsev at '
 ]).map((t,i)=>'<p>'+t+(i===3?'<a href="mailto:'+mail+'">'+mail+'</a>':'')+'</p>').join('')+'</div>'
 }
 else if(key==='resume')resume()
 else if(project>=0)viewer()
 else return
 dialog.setAttribute('aria-label',article.querySelector('h2').textContent)
 dialog.scrollTop=0;dialog.showModal();dialog.scrollTop=0
}
window.addEventListener('popstate',()=>{
 if(!dialog.open && !history.state?.overlay)updateGallery()
 sync()
})
dialog.oncancel=e=>{e.preventDefault();dismiss()}
$('#closeBtn').onclick=dismiss
dialog.onclick=e=>{
 if(e.target!==dialog)return
 const r=dialog.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()
}
function viewer(){
 const i=project,p=projects[i],pics=images(i),count=pics.length||(portfolioData[i].demo?1:2)
 slide=0;dialog.className='viewer'
 const label=n=>tr('Слайд ','Slide ')+(n+1)
 article.innerHTML=`<div class="reel"><div class="slides" role="region" aria-label="${tr('Галерея','Gallery')}"></div>
 ${count>1?`<div class="slideNav"><button aria-label="${tr('Назад','Previous')}">${icon(12)}</button><button aria-label="${tr('Вперёд','Next')}">${icon(6)}</button></div>`:''}</div>
 ${count>1?'<div class="steps"></div>':''}
 <div class="info"><h2>${title(i)}</h2><p>${blurb(i)}</p>
 ${portfolioData[i].demo?'<small>'+tr('Демо для проверки каталога','Catalog demo')+'</small>':''}
 ${p[4]?`<div class="controls"><a href="${p[4]}" target="_blank" rel="noopener noreferrer">${tr('Кейс на Behance','Behance case study')} ${icon(7)}</a></div>`:''}</div>`
 const strip=article.querySelector('.slides'),steps=article.querySelector('.steps')
 function go(n){
  const target=(n+count)%count
  strip.scrollTo({left:target*strip.clientWidth,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 for(let n=0;n<count;n++){
  const item=document.createElement('div')
  item.className='blankSlide'
  if(pics.length){
   const image=new Image()
   image.alt=article.querySelector("h2").textContent+' · '+label(n)
   image.draggable=false
   if(n>1)image.loading='lazy'
   image.src=pics[n];item.append(image)
  }else item.textContent=count>1?label(n):''
  strip.append(item)
  if(steps){
   const dot=document.createElement('button')
   dot.ariaLabel=label(n)
   dot.onclick=()=>go(n)
   steps.append(dot)
  }
 }
 dialog.onkeydown=null
 if(!steps)return
 const dots=[...steps.children]
 function sync(){
  slide=Math.max(0,Math.min(count-1,Math.round(strip.scrollLeft/(strip.clientWidth||1))))
  dots.forEach((dot,n)=>dot.setAttribute('aria-current',String(n===slide)))
 }
 sync()
 strip.onscroll=sync
 article.querySelectorAll('.slideNav button').forEach((btn,n)=>btn.onclick=()=>go(slide+(n?1:-1)))
 dialog.onkeydown=e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(slide+(e.key==='ArrowRight'?1:-1))}
 }
}
function resume(){
 dialog.onkeydown=null;dialog.className='cv'
 const b=bios[+en]
 const groups=tr([[[0,'Реклама и графика'],[1,'Нейросети и шаблоны'],[3,'Адаптация и производство']],[[0,'Фирменный стиль'],[1,'Интернет-магазин'],[3,'Кампании и маркетплейсы'],[6,'Продукт и производство'],[8,'Видео и нейросети']],[[0,'Айдентика и реклама'],[3,'Работа с заказчиком']]],[[[0,'Advertising'],[1,'AI and templates'],[3,'Adaptation and production']],[[0,'Brand identity'],[1,'Online store'],[3,'Campaigns and marketplaces'],[6,'Product and production'],[8,'Video and AI']],[[0,'Branding and advertising'],[3,'Client work']]])
 article.innerHTML=`<div class="cvbar"><a href="cv-${en?'en':'ru'}.pdf?v=41" download="Konstantin-Chigintsev-${en?'EN':'RU'}.pdf">${icon(8)} ${tr('Скачать PDF','Download PDF')}</a></div>
 <div class="paper"><div class="person"><img src="ava.png?v=16" alt=""><div><h2>${b.title}</h2><p>${b.role}</p></div></div>
 <small>${b.meta}</small><div class="links">${write()}<a href="mailto:${mail}">${mail}</a></div>
 <h3>${b.work}</h3>${b.jobs.map(([date,name,role,desc,items,meta],i)=>`<details><summary><small>${date}</small><strong>${name}</strong><span>${role}</span></summary>
 <div class="job"><small>${meta}</small>${desc.map(s=>'<p>'+s+'</p>').join('')}
 ${groups[i].map(([start,label],j)=>`<h4>${label}</h4><ul>${items.slice(start,groups[i][j+1]?.[0]).map(s=>'<li>'+s+'</li>').join('')}</ul>`).join('')}</div></details>`).join('')}
 <h3>${b.skills}</h3>${tags([...skills(),...tr(['Типографика','Обработка фотографий','Генеративная графика'],['Typography','Photo editing','Generative graphics'])])}${tags(toolsList())}<h3>${b.education}</h3>${b.studies.map(s=>'<p>'+s+'</p>').join('')}<small>${b.languages}</small></div>`
}
migrate();render();sync();if(!dialog.open&&(category()>=0||location.hash==='#works'))scrollRoute()
document.fonts.ready.then(revealCategory)
window.addEventListener('pageshow',event=>{
 if(!event.persisted)return
 if(en!==(localStorage.locale!=='ru')){en=localStorage.locale!=='ru';render()}
 theme();revealCategory()
})
