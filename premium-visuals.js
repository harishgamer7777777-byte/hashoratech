/* HASHORATECH LUXURY VISUAL ENGINE — progressive enhancement */
(()=>{"use strict";
const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=window.matchMedia&&window.matchMedia("(hover:hover) and (pointer:fine)").matches;
function init(){
 const canvas=document.createElement("canvas");canvas.className="ht-visual-canvas";canvas.setAttribute("aria-hidden","true");
 const ctx=canvas.getContext("2d",{alpha:true});if(!ctx)return;
 document.body.appendChild(canvas);
 let w=0,h=0,dpr=1,points=[],mx=-1000,my=-1000,raf=0,last=0;
 const count=innerWidth<700?24:48;
 function resize(){w=innerWidth;h=innerHeight;dpr=Math.min(devicePixelRatio||1,1.5);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+"px";canvas.style.height=h+"px";ctx.setTransform(dpr,0,0,dpr,0,0);points=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.12,vy:(Math.random()-.5)*.12,r:.5+Math.random()*1.1,a:.12+Math.random()*.28}));}
 function draw(t){if(document.hidden){raf=0;return;}if(t-last<32){raf=requestAnimationFrame(draw);return;}last=t;ctx.clearRect(0,0,w,h);
  for(let i=0;i<points.length;i++){const p=points[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
   const dx=mx-p.x,dy=my-p.y,dist=Math.hypot(dx,dy);if(dist<135&&dist>0){p.x-=dx/dist*(135-dist)*.002;p.y-=dy/dist*(135-dist)*.002;}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(230,199,124,"+p.a+")";ctx.fill();
   for(let j=i+1;j<points.length;j++){const q=points[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<95){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba(169,139,255,"+(.075*(1-d/95))+")";ctx.lineWidth=.6;ctx.stroke();}}
   if(dist<125){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.strokeStyle="rgba(230,199,124,"+(.16*(1-dist/125))+")";ctx.lineWidth=.7;ctx.stroke();}
  }raf=requestAnimationFrame(draw);
 }
 resize();addEventListener("resize",resize,{passive:true});document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!raf){last=0;raf=requestAnimationFrame(draw);}});
 if(!reduce)raf=requestAnimationFrame(draw);
 if(fine&&!reduce){
  const aura=document.createElement("div");aura.className="ht-cursor-aura";aura.setAttribute("aria-hidden","true");document.body.appendChild(aura);
  let x=-100,y=-100,tx=-100,ty=-100,cr=0;
  function cursor(){x+=(tx-x)*.24;y+=(ty-y)*.24;aura.style.left=x+"px";aura.style.top=y+"px";cr=requestAnimationFrame(cursor);}cr=requestAnimationFrame(cursor);
  addEventListener("pointermove",e=>{tx=e.clientX;ty=e.clientY;mx=e.clientX;my=e.clientY;aura.classList.add("is-visible");},{passive:true});
  addEventListener("pointerdown",()=>aura.classList.add("is-hover"),{passive:true});addEventListener("pointerup",()=>aura.classList.remove("is-hover"),{passive:true});
  document.querySelectorAll("a,button,input,select,textarea,[role=button]").forEach(el=>{el.addEventListener("pointerenter",()=>aura.classList.add("is-hover"));el.addEventListener("pointerleave",()=>aura.classList.remove("is-hover"));});
  addEventListener("blur",()=>aura.classList.remove("is-visible"));
 }
 if(fine&&!reduce){
  document.querySelectorAll(".portfolio-art,.service-art,.service-card,.price-card,.portfolio-card,.portfolio-project,.founder-vision-card,.contact-form-wrapper,.contact-bottom,.portfolio-cta,.portfolio-approach-grid article,.price-featured,.about-card,.process-card").forEach(card=>{
   card.classList.add("ht-holo-card");
   card.addEventListener("pointermove",e=>{const r=card.getBoundingClientRect();card.style.setProperty("--ht-card-x",((e.clientX-r.left)/r.width*100)+"%");card.style.setProperty("--ht-card-y",((e.clientY-r.top)/r.height*100)+"%");});
  });
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();