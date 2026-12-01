document.addEventListener("DOMContentLoaded",()=>{
  const canvas=document.getElementById("motion-field");
  if(!canvas)return;
  const ctx=canvas.getContext("2d");
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer=window.matchMedia("(pointer:fine)").matches;
  let w=0,h=0,dpr=1,particles=[],raf=0,time=0;
  const pointer={x:-9999,y:-9999,px:-9999,py:-9999,active:false,down:false};
  const cursor={root:null,ring:null,dot:null,label:null,trail:[],x:-100,y:-100};
  const rand=(a,b)=>a+Math.random()*(b-a);

  // Build a custom editorial cursor only on devices with a real mouse.
  if(finePointer){
    document.body.classList.add("hx-custom-cursor");
    cursor.root=document.createElement("div");cursor.root.className="hx-cursor";cursor.root.setAttribute("aria-hidden","true");
    cursor.ring=document.createElement("span");cursor.ring.className="hx-cursor-ring";
    cursor.dot=document.createElement("span");cursor.dot.className="hx-cursor-dot";
    cursor.label=document.createElement("span");cursor.label.className="hx-cursor-label";cursor.label.textContent="MOVE";
    cursor.root.append(cursor.ring,cursor.dot,cursor.label);document.body.appendChild(cursor.root);
    for(let i=0;i<9;i++){const node=document.createElement("i");node.className="hx-cursor-trail";cursor.root.appendChild(node);cursor.trail.push(node);}
    document.addEventListener("pointermove",e=>{
      cursor.x=e.clientX;cursor.y=e.clientY;
      const stage=canvas.getBoundingClientRect();
      const inside=e.clientX>=stage.left&&e.clientX<=stage.right&&e.clientY>=stage.top&&e.clientY<=stage.bottom;
      cursor.root.classList.toggle("is-over-stage",inside);
      cursor.label.textContent=inside?(pointer.down?"PULL":"MOVE"):"EXPLORE";
      if(inside){pointer.px=pointer.x;pointer.py=pointer.y;pointer.x=e.clientX-stage.left;pointer.y=e.clientY-stage.top;pointer.active=true;}
      else pointer.active=false;
    },{passive:true});
    document.addEventListener("pointerdown",()=>{pointer.down=true;cursor.root.classList.add("is-pressed");});
    document.addEventListener("pointerup",()=>{pointer.down=false;cursor.root.classList.remove("is-pressed");});
    document.addEventListener("pointerleave",()=>{pointer.active=false;cursor.root.classList.add("is-hidden");});
    document.addEventListener("pointerenter",()=>cursor.root.classList.remove("is-hidden"));
  }

  function resize(){
    const r=canvas.getBoundingClientRect();w=r.width;h=r.height;dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(1150,Math.max(420,Math.floor(w*h/430)));
    particles=Array.from({length:count},()=>({x:rand(0,w),y:rand(0,h),ox:0,oy:0,vx:0,vy:0,size:rand(.55,1.65),phase:rand(0,Math.PI*2),tone:Math.random()}));
    particles.forEach(p=>{p.ox=p.x;p.oy=p.y;});
  }
  function drawCursor(){
    if(!cursor.root)return;
    const dx=cursor.x-cursor.root._x||0,dy=cursor.y-cursor.root._y||0;
    cursor.root._x=(cursor.root._x||cursor.x)+dx*.24;cursor.root._y=(cursor.root._y||cursor.y)+dy*.24;
    cursor.root.style.transform=`translate3d(${cursor.root._x}px,${cursor.root._y}px,0)`;
    cursor.trail.forEach((node,i)=>{const lag=(i+1)*.055;node.style.transform=`translate3d(${-dx*lag}px,${-dy*lag}px,0) scale(${1-i*.075})`;node.style.opacity=String(.36-i*.035);});
  }
  function draw(){
    time+=.012;ctx.clearRect(0,0,w,h);
    const radius=pointer.down?180:135;
    // Subtle moving field gradient.
    const glow=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,Math.max(w,h)*.7);
    glow.addColorStop(0,"rgba(92,82,170,.10)");glow.addColorStop(1,"rgba(8,10,18,0)");
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    for(const p of particles){
      p.phase+=.008;
      const driftX=Math.sin(time*.65+p.phase)*.12,driftY=Math.cos(time*.52+p.phase)*.12;
      let ax=(p.ox-p.x)*.008+driftX,ay=(p.oy-p.y)*.008+driftY;
      if(pointer.active){
        const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.sqrt(dx*dx+dy*dy)||.001;
        if(dist<radius){
          const influence=(1-dist/radius),force=influence*(pointer.down?1.45:.85);
          const swirl=pointer.down?-.75:.58;
          ax+=(dx/dist*force+(-dy/dist)*swirl*force)*.85;
          ay+=(dy/dist*force+(dx/dist)*swirl*force)*.85;
        }
      }
      p.vx=(p.vx+ax)*.91;p.vy=(p.vy+ay)*.91;p.x+=p.vx;p.y+=p.vy;
      if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
    }
    // Connect nearby points around the pointer to create a living constellation.
    if(pointer.active){
      const near=particles.filter(p=>(p.x-pointer.x)**2+(p.y-pointer.y)**2<radius*radius);
      for(let i=0;i<near.length;i++)for(let j=i+1;j<near.length;j++){
        const a=near[i],b=near[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
        if(d<42){ctx.strokeStyle=`rgba(178,157,255,${(1-d/42)*.26})`;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
      }
      const pulse=pointer.down?1.25:1;
      ctx.beginPath();ctx.arc(pointer.x,pointer.y,18+Math.sin(time*5)*3,0,Math.PI*2);ctx.strokeStyle="rgba(216,255,125,.55)";ctx.lineWidth=1;ctx.stroke();
      ctx.beginPath();ctx.arc(pointer.x,pointer.y,radius*.58*pulse,0,Math.PI*2);ctx.strokeStyle="rgba(155,129,255,.12)";ctx.lineWidth=1;ctx.stroke();
    }
    for(const p of particles){
      const shimmer=.5+.5*Math.sin(time*1.7+p.phase);
      const dx=pointer.active?p.x-pointer.x:9999,dy=pointer.active?p.y-pointer.y:9999;
      const near=pointer.active&&dx*dx+dy*dy<radius*radius;
      const alpha=near?.48+shimmer*.5:.22+shimmer*.42;
      const hue=p.tone>0.78?185:(p.tone>0.45?250:75);
      ctx.beginPath();ctx.fillStyle=`hsla(${hue},${near?95:70}%,${near?78:66}%,${alpha})`;
      ctx.arc(p.x,p.y,p.size*(near?1.65:1),0,Math.PI*2);ctx.fill();
    }
    if(cursor.root)drawCursor();
    if(!reduce)raf=requestAnimationFrame(draw);
  }
  new ResizeObserver(resize).observe(canvas);resize();draw();
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancelAnimationFrame(raf);else if(!reduce)draw();});
});