let language="ar";
const langButton=document.getElementById("lang");
function setLanguage(next){
  language=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});
  langButton.textContent=next==="ar"?"EN":"عربي";
  document.querySelectorAll("input:not([type=file]),textarea").forEach(el=>el.placeholder=next==="ar"?"اكتب هنا...":(el.type==="email"?"name@example.com":"Type here..."));
}
langButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();

const WHATSAPP_NUMBER="201273592305";
document.getElementById("projectForm").addEventListener("submit",e=>{
  e.preventDefault();
  const form=e.currentTarget;
  const data=new FormData(form);
  const name=(data.get("name")||"").toString().trim();
  const email=(data.get("email")||"").toString().trim();
  const service=(data.get("service")||"").toString().trim();
  const details=(data.get("details")||"").toString().trim();
  const isArabic=language==="ar";
  const message=isArabic
    ? "مرحباً URI AI، عايز أطلب مشروع جديد.\n\nالاسم: "+name+"\nالبريد الإلكتروني: "+email+"\nالخدمة المطلوبة: "+service+"\nتفاصيل المشروع: "+details+"\n\nهكمل إرسال أي ملفات مرفقة هنا على واتساب."
    : "Hello URI AI, I'd like to start a project.\n\nName: "+name+"\nEmail: "+email+"\nRequested service: "+service+"\nProject details: "+details+"\n\nI will send any attachments here in WhatsApp.";
  const url="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message);
  window.open(url,"_blank","noopener,noreferrer");
  document.getElementById("formMessage").textContent=isArabic
    ?"اتفتح واتساب برسالة طلبك. راجع الرسالة واضغط إرسال، وابعت الملفات هناك لو عندك."
    :"WhatsApp opened with your project request. Review and send the message, then attach any files there.";
});