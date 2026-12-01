/* HASHORATECH — shared site experience controls */
(()=>{"use strict";
function init(){
 const path=location.pathname.split("/").pop()||"index.html";
 document.querySelectorAll("#siteNav a").forEach(link=>{
  const href=(link.getAttribute("href")||"").split("#")[0].split("?")[0];
  if(href===path){link.classList.add("active");link.setAttribute("aria-current","page");}
  else if(link.hasAttribute("aria-current"))link.removeAttribute("aria-current");
 });
 if(!document.getElementById("hx-scroll-progress")){
  const progress=document.createElement("div");progress.id="hx-scroll-progress";progress.setAttribute("aria-hidden","true");
  const fill=document.createElement("span");progress.appendChild(fill);document.body.appendChild(progress);
  const top=document.createElement("button");top.id="hx-back-to-top";top.type="button";top.setAttribute("aria-label","Back to top");top.title="Back to top";top.innerHTML="↑";document.body.appendChild(top);
  const reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ticking=false;
  const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;const pct=max>0?Math.min(100,Math.max(0,scrollY/max*100)):0;fill.style.width=pct+"%";top.classList.toggle("is-visible",scrollY>520);ticking=false;};
  addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(update);ticking=true;}},{passive:true});
  addEventListener("resize",update,{passive:true});
  top.addEventListener("click",()=>scrollTo({top:0,behavior:reduce?"auto":"smooth"}));
  update();
 }
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();