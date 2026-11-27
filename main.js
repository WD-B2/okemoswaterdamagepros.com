(function(){
  var root = document.documentElement;
  var toggle = document.getElementById('mob-toggle');
  var drawer = document.getElementById('mob-drawer');
  var overlay = document.getElementById('mob-overlay');
  var closeBtn = document.getElementById('drawer-close');
  function openDrawer(){
    if(!drawer) return;
    drawer.hidden = false; overlay.hidden = false;
    requestAnimationFrame(function(){ drawer.classList.add('open'); overlay.classList.add('open'); });
    root.style.overflow = 'hidden';
    toggle.setAttribute('aria-expanded','true');
    if(closeBtn) closeBtn.focus();
  }
  function closeDrawer(){
    if(!drawer) return;
    drawer.classList.remove('open'); overlay.classList.remove('open');
    root.style.overflow = '';
    toggle.setAttribute('aria-expanded','false');
    setTimeout(function(){ drawer.hidden = true; overlay.hidden = true; }, 260);
    toggle.focus();
  }
  if(toggle){ toggle.addEventListener('click', openDrawer); }
  if(closeBtn){ closeBtn.addEventListener('click', closeDrawer); }
  if(overlay){ overlay.addEventListener('click', closeDrawer); }
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && drawer && drawer.classList.contains('open')) closeDrawer(); });
  window.addEventListener('resize', function(){ if(window.innerWidth > 768 && drawer && drawer.classList.contains('open')){ drawer.classList.remove('open'); overlay.classList.remove('open'); root.style.overflow=''; drawer.hidden = true; overlay.hidden = true; } });
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function(it){
    var q = it.querySelector('.faq-q');
    if(!q) return;
    q.addEventListener('click', function(){
      var open = it.classList.toggle('open');
      q.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
