/* Phone menu for every page (Dec 30). Built here so there is one copy to edit. */
(function(){
  var bar=document.querySelector('header .nav');
  if(!bar||typeof HTMLDialogElement==='undefined')return;
  var home=!!document.getElementById('rumbo-form');
  var links=[['Services','/services/'],['Pricing','/#pricing'],['Reviews','/#reviews'],['Service area','/#areas'],['Guides','/guides/'],['About Bradley','/about/']];
  var x='<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">';
  var b=document.createElement('button');
  b.type='button';b.className='menu-btn';b.setAttribute('aria-label','Open menu');b.setAttribute('aria-haspopup','dialog');
  b.innerHTML=x+'<path d="M4 8h16M4 16h16"/></svg>';
  bar.appendChild(b);
  var d=document.createElement('dialog');
  d.className='menu';d.setAttribute('aria-label','Menu');
  d.innerHTML='<div class="menu-top"><span class="brand"><img src="/logo.svg" alt="" width="40" height="52">Fields of Heshbon</span><button type="button" class="menu-btn" aria-label="Close menu">'+x+'<path d="M6 6l12 12M18 6L6 18"/></svg></button></div><nav aria-label="Site">'+links.map(function(l){return '<a href="'+l[1]+'">'+l[0]+'</a>';}).join('')+'</nav><div class="menu-cta"><a class="btn btn-sun" href="'+(home?'#rumbo-form':'/#contact')+'">Request a visit</a><a class="btn btn-ghost" href="tel:+15056998514">Call 505-699-8514</a></div>';
  document.body.appendChild(d);
  b.addEventListener('click',function(){d.showModal();});
  d.querySelector('.menu-btn').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){if(e.target.closest('a'))d.close();});
  window.matchMedia('(min-width:901px)').addEventListener('change',function(m){if(m.matches&&d.open)d.close();});
})();

/* App-style tabs: on the homepage, Home scrolls to the top and Request lights up while the form is on screen. */
(function(){
  var f=document.getElementById('rumbo-form'),h=document.querySelector('.mbar a[href="/"]'),r=document.querySelector('.mbar a[href="#rumbo-form"]');
  if(!f||!h||!r)return;
  h.addEventListener('click',function(e){e.preventDefault();history.replaceState(null,'','/');window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});
  if(!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){
    var on=es[es.length-1].isIntersecting;
    (on?h:r).removeAttribute('aria-current');(on?r:h).setAttribute('aria-current',on?'true':'page');
  },{rootMargin:'-45% 0px -45% 0px'}).observe(f);
})();

/* Outage repair (added Dec 30, 2026): from Nov 30 to Dec 20 the homepage address forwarded to a misspelled domain, and phones that visited then may have saved that redirect. On any other page, fetch a fresh copy of the homepage once per device, which replaces the saved redirect. Safe to remove after 2027. */
(function(){
  var k='foh-home-ok';
  try{if(localStorage.getItem(k))return;}catch(e){}
  function ok(){try{localStorage.setItem(k,'1');}catch(e){}}
  if(location.pathname==='/'){ok();return;}
  if(!window.fetch)return;
  var fix=fetch('/',{cache:'reload'}).then(function(r){if(r.ok&&!r.redirected)ok();}).catch(function(){});
  var done=false;fix.then(function(){done=true;});
  /* A tap on a homepage link before the repair finishes waits for it (3 seconds at most). */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="/"]');
    if(done||!a||a.pathname!=='/'||a.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey)return;
    e.preventDefault();
    var go=function(){if(go.x)return;go.x=1;done=true;location.href=a.href;};
    fix.then(go);setTimeout(go,3000);
  });
})();
