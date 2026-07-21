document.addEventListener('DOMContentLoaded',function(){
 const toggle=document.querySelector('.nav-toggle');
 const nav=document.querySelector('.main-nav');
 if(toggle&&nav){
   toggle.setAttribute('aria-expanded','false');
   toggle.addEventListener('click',function(){
     const open=nav.classList.toggle('open');
     toggle.setAttribute('aria-expanded',String(open));
   });
 }
});