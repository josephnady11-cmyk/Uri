"use strict";
let language="ar";
const langButton=document.getElementById("lang");
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setLanguage(next){
  language=next;
  document.documentElement.lang=next;
  document.documentElement.dir=next==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});
  langButton.textContent=next==="ar"?"EN":"عربي";
  document.querySelectorAll("#projectForm input:not([type=file]),#projectForm textarea").forEach(el=>{
    if(el.name==="email") el.placeholder="name@example.com";
    else el.placeholder=next==="ar"?"اكتب هنا...":"Type here...";
  });
}
langButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));

const nav=document.getElementById("nav");
document.getElementById("menu").addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  document.getElementById("menu").setAttribute("aria-expanded",String(open));
});
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

/* Portfolio category filters */
document.querySelectorAll(".filter").forEach(button=>{
  button.addEventListener("click",()=>{
    const category=button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item=>{
      const active=item===button;
      item.classList.toggle("active",active);
      item.setAttribute("aria-pressed",String(active));
    });
    document.querySelectorAll(".work-card[data-category]").forEach(card=>{
      card.hidden=category!=="all"&&card.dataset.category!==category;
    });
  });
});

/* Reveal content only when it enters the viewport */
if("IntersectionObserver" in window && !reducedMotion){
  const revealObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");revealObserver.unobserve(entry.target)}
    });
  },{threshold:.12});
  document.querySelectorAll(".service,.work-card,.intro,.why-list p,.faq details").forEach(el=>{
    el.classList.add("reveal");revealObserver.observe(el);
  });
}

/* Robot responds subtly to page scroll and pointer movement */
const hero=document.querySelector(".hero");
const robot=document.querySelector(".robot");
let scrollQueued=false;
if(hero&&robot&&!reducedMotion){
  const updateRobot=()=>{
    const rect=hero.getBoundingClientRect();
    const progress=Math.max(0,Math.min(1,(window.innerHeight-rect.top)/(window.innerHeight+rect.height)));
    robot.style.setProperty("--scroll-tilt",((progress-.5)*7).toFixed(2)+"deg");
    robot.style.setProperty("--scroll-rise",((progress-.5)*-16).toFixed(1)+"px");
    scrollQueued=false;
  };
  window.addEventListener("scroll",()=>{
    if(!scrollQueued){window.requestAnimationFrame(updateRobot);scrollQueued=true}
  },{passive:true});
  hero.addEventListener("pointermove",event=>{
    if(event.pointerType==="touch")return;
    const r=hero.getBoundingClientRect();
    const x=(event.clientX-r.left)/r.width-.5;
    const y=(event.clientY-r.top)/r.height-.5;
    robot.style.setProperty("--pointer-x",(x*5).toFixed(2)+"deg");
    robot.style.setProperty("--pointer-y",(y*-4).toFixed(2)+"deg");
  },{passive:true});
  hero.addEventListener("pointerleave",()=>{
    robot.style.setProperty("--pointer-x","0deg");
    robot.style.setProperty("--pointer-y","0deg");
  });
}

/* Project enquiries open WhatsApp; attachments must be sent manually in chat */
const WHATSAPP_NUMBER="201273592305";
document.getElementById("projectForm").addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const value=name=>(data.get(name)||"").toString().trim();
  const isArabic=language==="ar";
  const message=isArabic
    ? "مرحباً URI AI، عايز أطلب مشروع جديد.\n\nالاسم: "+value("name")+"\nالبريد الإلكتروني: "+value("email")+"\nالخدمة المطلوبة: "+value("service")+"\nتفاصيل المشروع: "+value("details")+"\n\nهكمل إرسال أي ملفات مرفقة هنا على واتساب."
    : "Hello URI AI, I'd like to start a project.\n\nName: "+value("name")+"\nEmail: "+value("email")+"\nRequested service: "+value("service")+"\nProject details: "+value("details")+"\n\nI will send any attachments here in WhatsApp.";
  const url="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
  const opened=window.open(url,"_blank","noopener,noreferrer");
  const status=document.getElementById("formMessage");
  status.textContent=isArabic
    ? "لو واتساب ما اتفتحش تلقائياً، اضغط هنا لإكمال الطلب."
    : "If WhatsApp did not open automatically, use the link below to continue.";
  status.innerHTML=isArabic
    ? 'لو واتساب ما اتفتحش تلقائياً، <a href="'+url+'" target="_blank" rel="noopener">اضغط هنا لإكمال الطلب</a>. وابعت المرفقات داخل المحادثة.'
    : 'If WhatsApp did not open automatically, <a href="'+url+'" target="_blank" rel="noopener">click here to continue</a>. Send attachments in the chat.';
});
