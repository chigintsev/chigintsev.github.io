'use strict'
{
 const editing=document.currentScript.dataset.panel==='yes'
 const entry=editing?'admin.js?v=32':'app.js?v=36'
 const locked=editing?document.querySelectorAll('header button,main button,main input'):[]
 for(const control of locked)control.disabled=true
 function fail(){
   const box=document.getElementById(editing?'msg':'page')
   box.textContent='Не удалось открыть каталог. '
   const retry=document.createElement('button')
   retry.textContent='Повторить'
   retry.onclick=()=>location.reload()
   box.append(retry)
 }
 // Each publication replaces projects.js without changing the page or its version.
 function script(src){
   const tag=document.createElement('script')
   tag.src=src
   tag.async=false
   tag.onerror=fail
   document.head.append(tag)
   return tag
 }
 const catalog=script('projects.js?rev='+Date.now())
 const mainScript=script(entry)
 mainScript.onload=()=>{
   if(typeof portfolioData==='undefined'||!Array.isArray(portfolioData)||!portfolioData.length)return fail()
   for(const control of locked)control.disabled=false
   if(!editing&&['#contacts','#about','#welcome'].includes(location.hash))
     document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
 }
}
