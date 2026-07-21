// PACKAGE 8 PATCH
document.querySelectorAll('.platform-card').forEach(card=>{
    card.addEventListener('mouseenter',()=>card.classList.add('active'));
    card.addEventListener('mouseleave',()=>card.classList.remove('active'));
});
