const menu=document.querySelector(".menu"),nav=document.querySelector(".header nav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));menu.querySelector("b").textContent=open?"×":"＋";});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.querySelector("b").textContent="＋";}));
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target);}}),{threshold:.12});
document.querySelectorAll(".eyebrow,.intro-grid,.big-number,.program-heading,.program-card,.workshop-layout,.visit-layout,.countdown,.closing h2").forEach(el=>{el.classList.add("reveal");io.observe(el);});
const end=new Date("2026-12-16T00:00:00+05:30").getTime(),pad=n=>String(n).padStart(2,"0");
function tick(){let t=Math.max(0,end-Date.now()),d=Math.floor(t/86400000);t%=86400000;let h=Math.floor(t/3600000);t%=3600000;let m=Math.floor(t/60000),s=Math.floor(t%60000/1000);document.querySelector("#d").textContent=String(d).padStart(3,"0");document.querySelector("#h").textContent=pad(h);document.querySelector("#m").textContent=pad(m);document.querySelector("#s").textContent=pad(s);}
tick();setInterval(tick,1000);