'use strict'
const el=id=>document.getElementById(id),data=structuredClone(portfolioData)
const statusText=t=>el('msg').textContent=t
const photos=new Map(),urls=new Map()
let current=data[0],db,dirty=false,revision=0
function remember(name,blob){photos.set(name,blob);urls.set(name,URL.createObjectURL(blob))}
function used(){return [...new Set(data.flatMap(p=>p.slides))].filter(n=>photos.has(n))}
function change(){
 dirty=true
 const id=++revision
 statusText('Сохраняю…')
 try{
 const tx=db.transaction('drafts','readwrite')
 tx.objectStore('drafts').put({data,base:JSON.stringify(portfolioData),files:used().map(n=>[n,photos.get(n)])},'current')
 tx.oncomplete=()=>{if(id===revision){dirty=false;statusText('Черновик сохранён в браузере')}}
 tx.onabort=()=>statusText('Не удалось сохранить. Скачайте файлы до выхода')
 }catch{statusText('Без автосохранения. Скачайте файлы до выхода')}
}
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}}
function start(){
 statusText('На сайте проектов: '+portfolioData.length)
 const req=indexedDB.open('portfolio-editor',1)
 req.onupgradeneeded=()=>req.result.createObjectStore('drafts')
 req.onerror=()=>{statusText('Без автосохранения');draw()}
 req.onsuccess=()=>{
 db=req.result
 const read=db.transaction('drafts').objectStore('drafts').get('current')
 read.onsuccess=()=>{
 const d=read.result
 if(d&&JSON.stringify(d.data)!==JSON.stringify(portfolioData)){
 if(d.base!==JSON.stringify(portfolioData)&&!confirm('На сайте есть изменения. Открыть старый черновик? Отмена откроет версию сайта'))return draw()
 data.splice(0,data.length,...d.data);current=data[0];d.files.forEach(([n,b])=>remember(n,b));statusText('Открыт черновик из этого браузера')
 }
 draw()
 }
 }
}
el('reset').onclick=()=>{
 if(!confirm('Удалить местный черновик и открыть последнюю версию сайта?'))return
 if(db){const t=db.transaction('drafts','readwrite');t.objectStore('drafts').clear();t.oncomplete=()=>{dirty=false;location.reload()}}
 else{dirty=false;location.reload()}
}
function button(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;return b}
function move(arr,i,d){if(!arr[i+d])return;[arr[i],arr[i+d]]=[arr[i+d],arr[i]];change();draw()}
function row(box,arr,i,item){
 const r=document.createElement('div');r.className='row';r.append(item)
 for(const d of [-1,1]){const b=button(d<0?'↑':'↓',()=>move(arr,i,d));b.disabled=!arr[i+d];b.setAttribute("aria-label",(d<0?"Выше":"Ниже")+" · "+(arr[i].title||i+1));r.append(b)}
 el(box).append(r);return r
}
function list(){
 el('list').replaceChildren()
 data.forEach((p,i)=>{const b=button((p.featured?'★  ':'')+(p.title||'Новый проект'),()=>{current=p;draw()});if(p===current)b.className='on';row('list',data,i,b)})
 el('total').textContent=data.filter(p=>p.featured).length+' из 3'
}
function draw(){
 list();const p=current;el('heading').textContent=p.title||'Новый проект';el('demo').checked=!!p.demo
 el('fields').replaceChildren();el('cats').replaceChildren();el('pics').replaceChildren()
 for(const [key,name] of Object.entries({title:'Название',english:'Название · EN',slug:'Адрес проекта · латиница, цифры и дефис',description:'Описание',translation:'Описание · EN',link:'Ссылка на кейс Behance'})){
 const l=document.createElement('label');l.textContent=name
 const f=document.createElement(['description','translation'].includes(key)?'textarea':'input')
 f.value=p[key];f.maxLength=key==='slug'?64:2000;f.oninput=()=>{p[key]=f.value;change();if(key==='title'){list();el('heading').textContent=f.value||'Новый проект'}};l.append(f);el('fields').append(l)}
 ;['Брендинг','UI/UX','Промо','Карточки','Другие'].forEach((t,i)=>{const l=document.createElement('label'),f=document.createElement('input');f.type='checkbox';f.checked=p.categories.includes(i+1);f.onchange=()=>{p.categories=f.checked?[...p.categories,i+1]:p.categories.filter(n=>n!==i+1);change()};l.append(f,t);el('cats').append(l)})
 el('star').checked=p.featured
 p.slides.forEach((name,i)=>{const img=new Image();img.src=urls.get(name)||name;row('pics',p.slides,i,img).append(button('Убрать',()=>{p.slides.splice(i,1);change();draw()}))})
}
el('star').onchange=e=>{current.featured=e.target.checked;change();list()}
el('add').onclick=()=>{current={title:'',english:'',slug:'project-'+Date.now(),categories:[5],featured:false,description:'',translation:'',slides:[],demo:false,link:''};data.push(current);change();draw()}
el('drop').onclick=()=>{if(data.length<=3)return alert('Оставьте минимум три проекта');if(confirm('Удалить проект из каталога?')){data.splice(data.indexOf(current),1);current=data[0];change();draw()}}
el('demo').onchange=e=>{current.demo=e.target.checked;change()}
async function upload(files){
 const p=current
 el('save').disabled=el('upload').disabled=true
 try{for(const f of files){
 if(!['image/png','image/webp','image/jpeg'].includes(f.type))throw Error()
 const img=await createImageBitmap(f),c=document.createElement('canvas'),scale=Math.min(1,2400/Math.max(img.width,img.height))
 c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale))
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);img.close()
 const blob=await new Promise(done=>c.toBlob(done,'image/webp',.92))
 if(!blob||blob.size>24*1024*1024)throw Error()
 const name='photo-'+crypto.randomUUID().replaceAll('-','')+(blob.type==='image/webp'?'.webp':'.png')
 remember(name,blob);p.slides.push(name);p.demo=false;change();draw()
 }}catch{alert('Не удалось добавить изображение. Попробуйте JPEG, PNG или WebP')}
 finally{el('upload').value='';el('save').disabled=el('upload').disabled=false}
}
el('upload').onchange=e=>upload([...e.target.files])
const zone=document.querySelector('.upload')
zone.ondragover=e=>e.preventDefault()
zone.ondrop=e=>{e.preventDefault();if(!el('upload').disabled)upload([...e.dataTransfer.files])}
function valid(){
 if(data.filter(p=>p.featured).length!==3)return alert('Выберите ровно три избранных проекта')
 for(const p of data){if(!p.title.trim()||!p.english.trim()||!p.categories.length||!/^[a-z0-9][a-z0-9-]{0,63}$/.test(p.slug)||data.some(q=>q!==p&&q.slug===p.slug)||p.link&&!/^https:\/\/www\.behance\.net\/gallery\/[0-9]+(?:\/[a-zA-Z0-9_%.-]+)?$/.test(p.link)){current=p;draw();return alert('Проверьте оба названия, уникальный адрес, категорию и ссылку Behance')}}
 return true
}
const file=()=>new Blob(['const portfolioData = ',JSON.stringify(data,null,2),';\n'],{type:'text/javascript'})
const downloadURLs=[]
el('save').onclick=()=>{
 if(!valid())return
 el('result').textContent=''
 const box=el('downloads');box.replaceChildren()
 downloadURLs.splice(0).forEach(u=>URL.revokeObjectURL(u))
 const files=[['projects.js',file()],...used().map(n=>[n,photos.get(n)])]
 for(const [name,blob] of files){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);downloadURLs.push(a.href);a.download=name
 a.textContent='↓ '+name+' · '+Math.ceil(blob.size/1024)+' КБ';box.append(a)
 }
 if(window.showDirectoryPicker){
 const save=button('Сохранить все в папку',async()=>{
 try{const dir=await window.showDirectoryPicker({mode:'readwrite'})
 for await(const entry of dir.keys())if(!entry.startsWith('.'))return alert('Выберите пустую папку, чтобы не перезаписать файлы')
 for(const [name,b] of files){const h=await dir.getFileHandle(name,{create:true});const w=await h.createWritable();await w.write(b);await w.close()}
 save.textContent='Готово · '+files.length+' шт.'
 }catch(e){if(e.name!=='AbortError')alert('Скачайте файлы по отдельности')}
 });box.prepend(save)
 }
 el('publish').showModal()
}
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
const frame=document.querySelector('iframe')
let previewSnapshot
window.readPreview=()=>previewSnapshot
el('preview').onclick=()=>{
 if(!valid())return
 previewSnapshot={rows:structuredClone(data),urls:Object.fromEntries(urls)}
 frame.src='preview.html'
 el('view').showModal()
}
el('view').onclose=()=>{frame.removeAttribute('src');previewSnapshot=null}
start()

el('verify').onclick=async()=>{
 const result=el('result')
 result.textContent='Проверяю опубликованный каталог…'
 try{
  const response=await fetch('projects.js?rev='+Date.now(),{cache:'no-store'})
  if(!response.ok)throw Error()
  const raw=await response.text()
  const rows=JSON.parse(raw.slice(raw.indexOf('['),raw.lastIndexOf(']')+1))
  if(JSON.stringify(rows)!==JSON.stringify(data)){
    result.textContent='На сайте проектов: '+rows.length+'. Каталог пока отличается от черновика. Проверьте, что загрузили projects.js без переименования, и повторите проверку после сборки GitHub Pages'
    return
  }
  const missing=[]
  for(const name of new Set(rows.flatMap(p=>p.slides))){
   if(!/^photo-[0-9a-f]+[.](webp|png)$/.test(name))continue
   const img=await fetch(name+'?rev='+Date.now(),{method:'HEAD',cache:'no-store'})
   if(!img.ok)missing.push(name)
  }
  result.textContent=missing.length?'Не найдены изображения: '+missing.join(', '):'Опубликовано. Каталог совпадает с черновиком. Проектов: '+rows.length
 }catch{result.textContent='Не удалось проверить сайт. Повторите проверку позже'}
}
