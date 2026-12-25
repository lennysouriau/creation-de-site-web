// Mettre ici l'identifiant Google Analytics 4 (G-XXXXXXX). Vide = aucune mesure.
const GA_ID="";
(function(){
const box=document.querySelector(".cookies");
let v=null;try{v=localStorage.getItem("consent")}catch(e){}
function load(){if(!GA_ID||window.gtag)return;const t=document.createElement("script");t.async=true;t.src="https://www.googletagmanager.com/gtag/js?id="+GA_ID;document.head.append(t);window.dataLayer=[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",GA_ID)}
if(box){if(v===null)box.hidden=false;box.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{try{localStorage.setItem("consent",b.dataset.c)}catch(e){}box.hidden=true;if(b.dataset.c==="1")load();else if(window.gtag)location.reload()})}
document.querySelectorAll("[data-cookies]").forEach(a=>a.onclick=e=>{e.preventDefault();if(box)box.hidden=false});
if(v==="1")load();
const m=["lenny.souriau","icloud.com"].join("@");
document.querySelectorAll("[data-mail]").forEach(el=>{el.textContent=m;if(el.tagName==="A")el.href="mailto:"+m});
})();
