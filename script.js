/* HASHORATECH — INTERACTION ENGINE */
document.addEventListener("DOMContentLoaded",()=>{
  "use strict";
  const toggle=document.getElementById("menuToggle"),nav=document.getElementById("siteNav");
  if(toggle&&nav){
    toggle.setAttribute("aria-controls","siteNav");
    toggle.setAttribute("aria-expanded",String(nav.classList.contains("active")));
    const setMenu=(open,returnFocus=false)=>{
      nav.classList.toggle("active",open);
      toggle.classList.toggle("active",open);
      toggle.setAttribute("aria-expanded",String(open));
      if(returnFocus)toggle.focus();
    };
    toggle.addEventListener("click",()=>setMenu(!nav.classList.contains("active")));
    nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>setMenu(false)));
    document.addEventListener("keydown",event=>{
      if(event.key==="Escape"&&nav.classList.contains("active"))setMenu(false,true);
    });
    document.addEventListener("click",event=>{
      if(nav.classList.contains("active")&&!nav.contains(event.target)&&!toggle.contains(event.target))setMenu(false);
    });
  }
  const header=document.querySelector(".site-header");
  const onScroll=()=>{if(header)header.classList.toggle("scrolled",scrollY>24);};
  addEventListener("scroll",onScroll,{passive:true});onScroll();
  const reveals=document.querySelectorAll(".reveal");
  if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});reveals.forEach(el=>observer.observe(el));}else reveals.forEach(el=>el.classList.add("visible"));
  const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

  /* Interactive 3D dot sphere — drag to rotate, move pointer to influence depth. */
  const canvas=document.getElementById("particle-orb");
  if(canvas){
    const ctx=canvas.getContext("2d"),reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w=0,h=0,dpr=1,points=[],rotation=.2,dragging=false,lastX=0,lastY=0,velocity=.002,pointerX=0,pointerY=0,raf=0;
    const count=1450,golden=Math.PI*(3-Math.sqrt(5));
    function resize(){const box=canvas.getBoundingClientRect();w=box.width;h=box.height;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);points=[];const radius=Math.min(w,h)*.36;for(let i=0;i<count;i++){const y=1-(i/(count-1))*2,r=Math.sqrt(1-y*y),theta=golden*i;points.push({x:Math.cos(theta)*r,y,z:Math.sin(theta)*r,size:.65+Math.random()*.85,phase:Math.random()*Math.PI*2});}}
    function draw(){ctx.clearRect(0,0,w,h);const radius=Math.min(w,h)*.38,cx=w/2,cy=h/2;rotation+=dragging?0:velocity;velocity+=(.002-velocity)*.018;const ax=pointerY*.18,ay=rotation+pointerX*.22,cosY=Math.cos(ay),sinY=Math.sin(ay),cosX=Math.cos(ax),sinX=Math.sin(ax),render=[];
      for(const p of points){const x=p.x*cosY-p.z*sinY,z=p.x*sinY+p.z*cosY,y=p.y*cosX-z*sinX,zz=p.y*sinX+z*cosX;const perspective=2.3/(2.3-zz*.42),px=cx+x*radius*perspective,py=cy+y*radius*perspective;render.push({px,py,z:zz,size:p.size*perspective,phase:p.phase});}
      render.sort((a,b)=>a.z-b.z);
      for(const p of render){const alpha=.18+((p.z+1)/2)*.78;const hue=178+((p.z+1)/2)*72;ctx.beginPath();ctx.fillStyle=`hsla(${hue},${72+p.z*8}%,${65+p.z*18}%,${alpha})`;ctx.arc(p.px,p.py,Math.max(.45,p.size),0,Math.PI*2);ctx.fill();if(p.z>.78){ctx.beginPath();ctx.fillStyle=`rgba(220,255,170,${alpha*.2})`;ctx.arc(p.px,p.py,p.size*4,0,Math.PI*2);ctx.fill();}}
      if(!reduce)raf=requestAnimationFrame(draw);
    }
    canvas.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener("pointermove",e=>{const rect=canvas.getBoundingClientRect();pointerX=(e.clientX-rect.left-rect.width/2)/rect.width;pointerY=(e.clientY-rect.top-rect.height/2)/rect.height;if(dragging){rotation+=(e.clientX-lastX)*.008;lastX=e.clientX;lastY=e.clientY;}});
    canvas.addEventListener("pointerup",()=>{dragging=false;});canvas.addEventListener("pointercancel",()=>{dragging=false;});
    new ResizeObserver(resize).observe(canvas);resize();draw();
    document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduce)draw();});
  }
});