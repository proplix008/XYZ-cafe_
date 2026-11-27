window.addEventListener("load",()=>setTimeout(()=>document.querySelector(".loader").classList.add("hide"),900));

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12, rootMargin:"0px 0px -60px 0px"});

document.querySelectorAll(".reveal,.reveal-scale").forEach(el=>observer.observe(el));

window.addEventListener("scroll",()=>{
  const y=window.scrollY;
  const hero=document.querySelector(".hero-bg");
  if(hero && y<window.innerHeight) hero.style.transform=`scale(1.03) translateY(${y*.04}px)`;
});
