let language="ar";
const langButton=document.getElementById("lang");
function setLanguage(next){
  language=next;document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});
  langButton.textContent=next==="ar"?"EN":"عربي";
  document.querySelectorAll("input,textarea").forEach(el=>el.placeholder=next==="ar"?"اكتب هنا...":(el.type==="email"?"name@example.com":"Type here..."));
}
langButton.addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("projectForm").addEventListener("submit",e=>{
 e.preventDefault();document.getElementById("formMessage").textContent=language==="ar"?"النموذج جاهز للربط بقاعدة البيانات. لم يتم إرسال طلبك بعد.":"The form is ready for backend integration. Your request has not been sent yet.";
});