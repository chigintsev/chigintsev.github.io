(()=>{
const page=document.querySelector('#page')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const canvas=document.createElement('canvas')
canvas.setAttribute('aria-hidden','true')
Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'-1',filter:'blur(3px)'})
const ctx=canvas.getContext('2d')
if(!ctx)return
let hero,visible=false,frame,last=-100,time=0
const {sin,cos,min,max}=Math
const smooth=x=>{x=max(0,min(1,x));return x*x*(3-2*x)}
const bell=x=>1/(1+x*x)
let im
function paint(){
 const t=time*.00021, dark=document.documentElement.classList.contains('dark')
 const w=canvas.width,h=canvas.height,data=im.data
 const narrow=w/h<1.6
 for(let j=0;j<h;j++){
  const y=j/h
  const fade=smooth(y/.22)*smooth((1-y)/.24)
  for(let side=0;side<2;side++){
   const phase=t+side*3.7
   const v=side?1-y:y
   const cy=.48+.17*sin(phase*.93),cx=.135+.051*cos(phase)
   const dy=v-cy,bend=.04*sin(phase*.73+v*4)
   const light=.5+.5*cos(phase*1.3+v*5)
   for(let i=0;i<w/2;i++){
    const x=i/w,dx=(x-cx)*2.15
    // Rotate the field around a drifting core, fading continuously at the rim.
    const q=(dx*dx+dy*dy)*10
    const turn=(.54+.16*sin(phase*1.2))/(1+q*q)
    const c=(1-turn*turn)/(1+turn*turn),r=2*turn/(1+turn*turn)
    const u=(dx*c-dy*r)/2.15+cx,z=dx*r+dy*c+cy
    const d=u-.135-.13*cos(z*5.4+phase*.72)-bend
    const f=u-.17-.12*sin(z*4.6-1.9+phase*.59)+bend
    const veil=bell(d/.15)*.19+bell(d/(d<0?.034:.087))*(.12+.19*light)
    const glow=bell(f/.135)*.13+bell(f/(f<0?.088:.028))*(.22-.12*light)
    const shade=veil*(.45+.55*smooth(-f/.11))+glow
    const safe=smooth((.48-x)/.36)*(1-(narrow?.88:.78)*smooth((y-.20)/.22)*smooth((.87-y)/.21)*smooth(x/(narrow?.15:.26)))
    const k=(j*w+(side?w-1-i:i))*4
    data[k]=dark?246:86;data[k+1]=dark?248:92;data[k+2]=dark?255:110
    data[k+3]=min(255,shade*fade*safe*(dark?186:158))
   }
  }
 }
 ctx.putImageData(im,0,0)
}
function tick(now){
 if(now-last>=15){time+=min(50,now-last);last=now;paint()}
 frame=requestAnimationFrame(tick)
}
function update(){
 cancelAnimationFrame(frame)
 if(!im||!hero||document.hidden||!visible)return
 paint()
 if(!motion.matches)frame=requestAnimationFrame(tick)
}
const resize=new ResizeObserver(()=>{
 const w=hero.clientWidth,h=hero.clientHeight
 if(!w||!h)return
 canvas.width=2*Math.round(min(280,w/3));canvas.height=Math.round(min(330,canvas.width*h/w))
 im=ctx.createImageData(canvas.width,canvas.height)
 update()
})
const view=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()})
function mount(){
 const next=document.querySelector('#welcome')
 if(next===hero)return
 resize.disconnect();view.disconnect();visible=false;hero=next;update()
 if(!hero)return
 hero.style.isolation='isolate'
 hero.prepend(canvas)
 resize.observe(hero);view.observe(hero)
}
new MutationObserver(mount).observe(page,{childList:true})
new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
motion.addEventListener('change',update)
document.addEventListener('visibilitychange',update)
mount()
})()
