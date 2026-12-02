const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add("visible"); revealObserver.unobserve(entry.target); }});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revealObserver.observe(el));

const parallaxEls=document.querySelectorAll(".parallax");
let ticking=false;
function parallax(){
  const vh=innerHeight;
  parallaxEls.forEach(el=>{
    const r=el.getBoundingClientRect();
    if(r.bottom>0 && r.top<vh){
      const speed=parseFloat(el.dataset.speed||.05);
      el.style.setProperty("--py",`${(vh/2-(r.top+r.height/2))*speed}px`);
    }
  });
  ticking=false;
}
addEventListener("scroll",()=>{if(!ticking){requestAnimationFrame(parallax);ticking=true}});
parallax();

document.querySelectorAll("[data-link]").forEach(a=>{
  a.addEventListener("click",e=>{
    const target=document.querySelector(a.getAttribute("href"));
    if(!target)return;
    e.preventDefault();
    const wipe=document.querySelector(".page-wipe");
    wipe.classList.remove("go"); void wipe.offsetWidth; wipe.classList.add("go");
    setTimeout(()=>target.scrollIntoView({behavior:"smooth"}),250);
  });
});

const weddingDate=new Date("2027-09-12T16:00:00-03:00").getTime();
const countdown=document.getElementById("countdown");
function updateCountdown(){
  const diff=Math.max(0,weddingDate-Date.now());
  const days=Math.floor(diff/86400000), hours=Math.floor(diff%86400000/3600000);
  const mins=Math.floor(diff%3600000/60000), secs=Math.floor(diff%60000/1000);
  const vals=[days,hours,mins,secs];
  countdown.querySelectorAll("strong").forEach((el,i)=>el.textContent=String(vals[i]).padStart(2,"0"));
}
updateCountdown();setInterval(updateCountdown,1000);
