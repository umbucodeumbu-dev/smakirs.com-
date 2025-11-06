AOS.init && AOS.init({ duration:700, once:true, easing:'ease-out-cubic' });

(function(){
  const nav = document.getElementById('navbar');
  function onScroll(){
    if(window.scrollY > 20) nav.classList.add('scrolled'); else nav.classList.remove('scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll);
})();

(function(){
  const slidesWrap = document.getElementById('teacherSlides');
  if(!slidesWrap) return;
  const slides = slidesWrap.children;
  const total = slides.length;
  let idx = 0;
  const prevBtn = document.getElementById('prevTeacher');
  const nextBtn = document.getElementById('nextTeacher');
  function go(i){
    idx = (i + total) % total;
    slidesWrap.style.transform = 'translateX(-' + (idx * 100) + '%)';
  }
  if(prevBtn) prevBtn.addEventListener('click', ()=> go(idx-1));
  if(nextBtn) nextBtn.addEventListener('click', ()=> go(idx+1));
  setInterval(()=> go(idx+1), 4500);
})();

(function(){
  const track = document.getElementById('actTrack');
  if(!track) return;
  const count = track.children.length;
  let aidx = 0;
  const prev = document.getElementById('prevAct');
  const next = document.getElementById('nextAct');
  function refresh(){ track.style.transform = 'translateX(-' + (aidx * 100) + '%)'; }
  if(prev) prev.addEventListener('click', ()=> { aidx = (aidx - 1 + count) % count; refresh(); });
  if(next) next.addEventListener('click', ()=> { aidx = (aidx + 1) % count; refresh(); });
  setInterval(()=> { aidx = (aidx + 1) % count; refresh(); }, 5000);
})();

(function(){
  const cf = document.getElementById('contactForm');
  const cm = document.getElementById('contactMessage');
  if(cf) cf.addEventListener('submit', function(e){ e.preventDefault(); if(cm) cm.style.display='block'; cf.reset(); setTimeout(()=> cm && (cm.style.display='none'), 4500); });
  const pf = document.getElementById('ppdbForm');
  const pm = document.getElementById('ppdbMessage');
  if(pf) pf.addEventListener('submit', function(e){ e.preventDefault(); if(pm) pm.style.display='block'; pf.reset(); setTimeout(()=> pm && (pm.style.display='none'), 5000); });
})();

(function(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        e.preventDefault();
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });
})();
