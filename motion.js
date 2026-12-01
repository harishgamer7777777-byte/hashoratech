document.addEventListener("DOMContentLoaded",()=>{
 const scenes=[...document.querySelectorAll(".hx-film-scene")],dots=[...document.querySelectorAll("#film-dots button")],bar=document.querySelector("#film-progress i"),count=document.getElementById("film-scene-count"),play=document.getElementById("film-play"),icon=document.getElementById("film-play-icon"),label=document.getElementById("film-play-label"),replay=document.getElementById("film-replay");
 if(!scenes.length)return;
 const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
 let current=0,elapsed=0,last=performance.now(),playing=!reduced,raf=0;
 const durations=scenes.map(s=>Number(s.dataset.duration)||6000);
 function setScene(index){current=(index+scenes.length)%scenes.length;elapsed=0;scenes.forEach((s,i)=>s.classList.toggle("is-active",i===current));dots.forEach((d,i)=>d.classList.toggle("active",i===current));count.textContent=String(current+1).padStart(2,"0")+" — "+String(scenes.length).padStart(2,"0");if(bar)bar.style.width="0%";}
 function update(now){const dt=Math.min(80,now-last);last=now;if(playing){elapsed+=dt;if(elapsed>=durations[current])setScene(current+1);if(bar)bar.style.width=Math.min(100,elapsed/durations[current]*100)+"%";}raf=requestAnimationFrame(update);}
 function sync(){icon.textContent=playing?"Ⅱ":"▶";label.textContent=playing?"PAUSE":"PLAY";play.setAttribute("aria-label",playing?"Pause film":"Play film");}
 play.addEventListener("click",()=>{playing=!playing;last=performance.now();sync();});
 replay.addEventListener("click",()=>{setScene(0);playing=true;sync();});
 dots.forEach((d,i)=>d.addEventListener("click",()=>{setScene(i);playing=true;sync();}));
 document.addEventListener("visibilitychange",()=>{last=performance.now();});
 setScene(0);sync();
 if(reduced){playing=false;sync();}else raf=requestAnimationFrame(update);
});