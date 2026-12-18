
(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var fine=window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* barra de progresso de leitura */
var bar=document.createElement("div");bar.className="scroll-progress";bar.setAttribute("aria-hidden","true");
document.body.appendChild(bar);
var nav=document.querySelector(".nav");
var heroImg=document.querySelector(".hero-media .arch img");
var quizImg=document.querySelector(".quiz-media img");
var ticking=false;
function onScroll(){
  var y=window.scrollY||0;
  var max=document.documentElement.scrollHeight-window.innerHeight;
  bar.style.width=(max>0?Math.min(100,y/max*100):0)+"%";
  nav.classList.toggle("scrolled",y>24);
  if(!reduced){
    if(heroImg&&y<window.innerHeight*1.2)heroImg.style.transform="scale(1.12) translateY("+(y*0.055)+"px)";
    if(quizImg){
      var r=quizImg.parentElement.getBoundingClientRect();
      if(r.bottom>0&&r.top<window.innerHeight){
        var p=(window.innerHeight-r.top)/(window.innerHeight+r.height);
        quizImg.style.transform="scale(1.12) translateY("+((p-0.5)*36)+"px)";
      }
    }
  }
  ticking=false;
}
window.addEventListener("scroll",function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener("resize",onScroll,{passive:true});
onScroll();

/* reveal suave ao rolar (WAAPI: nada fica invisível antes da animação) */
var targets=document.querySelectorAll(
  ".hero-grid > div, .sec-head, .card, .quiz-grid > div, .compare-grid > div,"+
  ".testi-card, .faq-grid > div, .book-grid > div, .book-grid > form, footer .foot");
if(!reduced&&"IntersectionObserver" in window&&Element.prototype.animate){
  targets.forEach(function(el){el.classList.add("pre-reveal")});
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(!e.isIntersecting)return;
      io.unobserve(e.target);
      var idx=Array.prototype.indexOf.call(e.target.parentElement.children,e.target);
      e.target.classList.add("revealed");
      e.target.animate(
        [{opacity:0,transform:"translateY(30px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:850,delay:Math.min(idx,5)*90,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"});
    });
  },{threshold:0.08,rootMargin:"0px 0px -6% 0px"});
  targets.forEach(function(el){io.observe(el)});
}

/* tilt discreto no hero (só mouse) */
var heroMedia=document.querySelector(".hero-media");
if(fine&&!reduced&&heroMedia){
  heroMedia.addEventListener("pointermove",function(e){
    var r=heroMedia.getBoundingClientRect();
    var x=(e.clientX-r.left)/r.width-0.5, yy=(e.clientY-r.top)/r.height-0.5;
    heroMedia.style.transform="perspective(1100px) rotateY("+(x*4)+"deg) rotateX("+(-yy*4)+"deg)";
  });
  heroMedia.addEventListener("pointerleave",function(){
    heroMedia.style.transition="transform .6s cubic-bezier(.22,1,.36,1)";
    heroMedia.style.transform="";
    setTimeout(function(){heroMedia.style.transition=""},650);
  });
}

/* depoimentos: fade ao trocar */
var testiText=document.getElementById("testiText");
var testiCard=document.querySelector(".testi-card");
if(testiText&&testiCard&&!reduced&&"MutationObserver" in window){
  var first=true;
  new MutationObserver(function(){
    if(first){first=false;return}
    testiCard.classList.remove("swap");
    void testiCard.offsetWidth;
    testiCard.classList.add("swap");
  }).observe(testiText,{childList:true,characterData:true,subtree:true});
}
})();
