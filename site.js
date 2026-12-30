/* Phone menu for every page (Dec 30). Built here so there is one copy to edit. */
(function(){
  var bar=document.querySelector('header .nav');
  if(!bar||typeof HTMLDialogElement==='undefined')return;
  var links=[['Services','/services/'],['Pricing','/#pricing'],['Reviews','/#reviews'],['Service area','/#areas'],['Guides','/guides/'],['About Bradley','/about/']];
  var x='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">';
  var b=document.createElement('button');
  b.type='button';b.className='menu-btn';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-haspopup','dialog');
  b.innerHTML=x+'<path d="M4 8h16M4 16h16"/></svg>';
  bar.appendChild(b);
  var d=document.createElement('dialog');
  d.className='menu';d.setAttribute('aria-label','Menu');
  d.innerHTML='<div class="menu-top"><span class="brand"><img src="/logo.svg" alt="" width="40" height="52">Fields of Heshbon</span><button type="button" class="menu-btn" aria-label="Close menu">'+x+'<path d="M6 6l12 12M18 6L6 18"/></svg></button></div><nav aria-label="Site">'+links.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>';}).join('')+'</nav><div class="menu-cta"><a class="btn btn-sun" href="/request/">Request a visit</a><a class="btn btn-ghost" href="tel:+15056998514">Call 505-699-8514</a></div>';
  document.body.appendChild(d);
  b.addEventListener('click',function(){d.showModal();});
  d.querySelector('.menu-btn').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){if(e.target.closest('a'))d.close();});
  window.matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches&&d.open)d.close();});
})();

/* App-style phone screens (Dec 30): Home tab scrolls up, back arrow, swipe rows, service filters. */
(function(){
  var calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(location.pathname==='/'){
    var h=document.querySelector('.mbar a[href="/"]');
    if(h)h.addEventListener('click',function(e){e.preventDefault();history.replaceState(null,'','/');window.scrollTo({top:0,behavior:calm?'auto':'smooth'});});
  }
  /* Back arrow returns to the page you came from, at the same spot. From Google or a shared link it opens the parent page. */
  var b=document.querySelector('.back-btn');
  if(b)b.addEventListener('click',function(e){
    var r=document.referrer;
    if(r&&r.indexOf(location.origin+'/')===0&&history.length>1){e.preventDefault();history.back();}
  });
  /* Swipe rows without links inside need to be reachable by keyboard while they scroll. */
  var small=window.matchMedia('(max-width:900px)');
  function rows(){document.querySelectorAll('.swipe[aria-label]').forEach(function(s){
    if(small.matches){s.tabIndex=0;s.setAttribute('role','group');}else{s.removeAttribute('tabindex');s.removeAttribute('role');}
  });}
  rows();small.addEventListener('change',rows);
  var f=document.querySelector('.svc-filter');
  if(f)f.addEventListener('click',function(e){
    var t=e.target.closest('button');if(!t)return;
    f.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===t);});
    document.querySelectorAll('.svc-sec').forEach(function(s){s.hidden=!!t.dataset.f&&s.id!==t.dataset.f;});
    var top=f.parentNode.getBoundingClientRect().top+window.scrollY-72;
    if(window.scrollY>top)window.scrollTo({top:top,behavior:calm?'auto':'smooth'});
  });
})();

/* Outage repair (Dec 30, 2026): from Nov 30 to Dec 20 the homepage address forwarded to a misspelled domain, and phones that visited then may have saved that redirect for "/". Links to the homepage therefore go to "/?h=1", which can't have a saved redirect, and the "?h=1" is removed from the address bar on arrival. A fresh copy of "/" is also fetched once per device to replace the saved redirect. Safe to remove after 2027. */
(function(){
  var home=location.pathname==='/',k='foh-home-ok2',seen=false;
  var bare=home&&!location.search;
  if(home&&location.search==='?h=1')history.replaceState(history.state,'','/'+location.hash);
  try{seen=!!localStorage.getItem(k);}catch(e){}
  function ok(){try{localStorage.setItem(k,'1');}catch(e){}}
  if(bare)ok();
  else if(!seen&&window.fetch)fetch('/',{cache:'reload'}).then(function(r){if(r.ok&&!r.redirected)ok();}).catch(function(){});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||a.origin!==location.origin||a.pathname!=='/'||a.search||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(home&&a.hash)return;
    e.preventDefault();
    location.href='/?h=1'+a.hash;
  });
})();
