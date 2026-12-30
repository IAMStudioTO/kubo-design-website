/* KUBO — shared behaviour for the inner pages: header + mobile menu, Privati/Business mode, reveal, before/after sliders. */
(function(){
  const MARK='<svg class="mark" width="32" height="32" viewBox="0 0 590 589" aria-hidden="true"><path fill="currentColor" d="M589.048 588.553H282.024V281.381H589.048V588.553ZM307.024 563.553H564.048V306.381H307.024V563.553ZM448.036 380.941H423.036V488.994H448.036V380.941ZM307.024 588.553H0V281.381H307.024V588.553ZM25 563.553H282.024V306.381H25V563.553ZM207.51 470.175H99.5137V495.175H207.51V470.175ZM207.51 374.759H99.5137V399.759H207.51V374.759ZM294.523 422.467H186.527V447.467H294.523V422.467ZM589.048 307.171H282.024V0H589.048V307.171ZM307.024 282.171H564.048V25H307.024V282.171ZM448.036 12.5V211.132H423.036V12.5H448.036ZM307.024 307.171H0V0H307.024V307.171ZM25 282.171H282.024V25H25V282.171ZM119.25 12.0054V112.333H94.25V12.0054H119.25ZM119.25 193.554H94.25V293.881H119.25V193.554ZM294.788 141.086H194.513V166.086H294.788V141.086Z"/></svg>';
  const LINKS=[['studio.html','Lo studio'],['servizi.html','Servizi'],['metodo.html','Il metodo'],['progetti.html','Progetti'],['contatti.html','Contatti']];
  const EN=document.documentElement.lang==='en',L=(it,en)=>EN?en:it;
  if(EN)LINKS.splice(0,LINKS.length,['interior-designer-turin.html','Homes'],['garden-terrace-design-turin.html','Gardens'],['office-retail-restaurant-design-turin.html','Business']);
  const other=document.querySelector('link[rel="alternate"][hreflang="'+(EN?'it':'en')+'"]');
  const lang=`<a href="${other?new URL(other.href).pathname:(EN?'/':'/en/')}" hreflang="${EN?'it':'en'}" lang="${EN?'it':'en'}" aria-label="${EN?'Versione italiana':'English version'}">${EN?'IT':'EN'}</a>`;
  const here=(document.body.dataset.page||'');
  const nav=LINKS.map(([h,t])=>`<a href="${h}"${h.startsWith(here)&&here?' aria-current="page"':''}>${t}</a>`).join('')+lang;
  const bar=document.createElement('header');bar.className='bar gut';
  bar.innerHTML=`<div class="in wrap"><a class="brand" href="./" aria-label="${L('KUBO, vai alla home','KUBO, go to home')}">${MARK}<span class="word"><b>KUBO</b><small>Interior &amp; Garden Design</small></span></a>
    <nav class="nav" aria-label="${L('Principale','Main')}">${nav}</nav>${EN?'<a class="cta" href="#" data-mail="Free call request - KUBO Design Studio">Book a free call</a>':'<a class="cta" href="contatti.html">Prenota la call</a>'}
    <button class="menubtn" aria-label="${L('Apri il menu','Open menu')}" aria-expanded="false"><i></i></button></div>`;
  document.body.prepend(bar);
  const sheet=document.createElement('div');sheet.className='sheet gut';sheet.hidden=true;sheet.setAttribute('role','dialog');sheet.setAttribute('aria-label','Menu');
  sheet.innerHTML=`<div class="top"><a class="brand" href="./">${MARK}<span class="word"><b>KUBO</b><small>Interior &amp; Garden Design</small></span></a><button class="close" aria-label="${L('Chiudi il menu','Close menu')}">×</button></div>
    <nav><a href="./">Home</a>${nav}</nav>${EN?'<a class="btn solid" href="#" data-mail="Free call request - KUBO Design Studio">Book a free call →</a>':'<a class="btn solid" href="contatti.html">Prenota la call →</a>'}`;
  document.body.append(sheet);
  const mb=bar.querySelector('.menubtn');
  mb.addEventListener('click',()=>{sheet.hidden=false;mb.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';sheet.querySelector('.close').focus();});
  const shut=()=>{sheet.hidden=true;mb.setAttribute('aria-expanded','false');document.body.style.overflow='';};
  sheet.querySelector('.close').addEventListener('click',shut);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!sheet.hidden)shut();});

  /* footer */
  const ft=document.createElement('footer');ft.className='foot gut';
  ft.innerHTML=`<div class="wrap"><div class="cols">
    <div><a class="brand" href="./">${MARK}<span class="word"><b>KUBO</b><small>Interior &amp; Garden Design</small></span></a><p style="margin-top:16px;max-width:34ch">Interni e giardino, un solo progetto. Per case, uffici, negozi e hospitality.</p></div>
    <div><h4>Studio</h4><ul><li><a href="studio.html">Lo studio</a></li><li><a href="metodo.html">Il metodo</a></li><li><a href="progetti.html">Progetti</a></li></ul></div>
    <div><h4>Servizi</h4><ul><li><a href="interior-design-torino.html">Interior design a Torino</a></li><li><a href="giardini-terrazzi-torino.html">Giardini e terrazzi a Torino</a></li><li><a href="uffici-negozi-ristoranti-torino.html">Uffici, negozi e ristoranti</a></li><li><a href="servizi.html#online">Progetto online</a></li></ul></div>
    <div><h4>Contatti</h4><ul><li><a href="#" data-mail="Richiesta dal sito KUBO">Scrivici ↗</a></li><li>Torino e Piemonte · in tutta Italia e online</li><li><a href="https://www.instagram.com/kubo.designstudio" target="_blank" rel="noopener">Instagram ↗</a></li><li><a href="https://www.linkedin.com/company/kubo-design-studio" target="_blank" rel="noopener">LinkedIn ↗</a></li><li><a href="contatti.html">Prenota la call</a></li><li><a href="/en/" hreflang="en" lang="en">English</a></li></ul></div>
  </div><div class="legal"><span>© 2026 KUBO DESIGN | KOLRS Studio. Tutti i diritti riservati.</span><span><a href="https://kolrs.studio" target="_blank" rel="noopener">KUBO è un progetto di KOLRS Studio ↗</a></span><span><a href="privacy.html">Privacy</a> · <a href="cookie.html">Cookie</a> · <a href="#" data-cookie-prefs>Preferenze cookie</a></span></div></div>`;
  if(EN)ft.innerHTML=`<div class="wrap"><div class="cols">
    <div><a class="brand" href="./">${MARK}<span class="word"><b>KUBO</b><small>Interior &amp; Garden Design</small></span></a><p style="margin-top:16px;max-width:34ch">Interiors and gardens, one project. For homes, workplaces, shops and hospitality.</p></div>
    <div><h4>Services</h4><ul><li><a href="interior-designer-turin.html">Interior designer in Turin</a></li><li><a href="garden-terrace-design-turin.html">Garden and terrace design</a></li><li><a href="office-retail-restaurant-design-turin.html">Offices, shops, restaurants</a></li></ul></div>
    <div><h4>Contact</h4><ul><li><a href="#" data-mail="Enquiry from the KUBO website">Write to us ↗</a></li><li>Turin and Piedmont · across Italy and online</li></ul></div>
    <div><h4>Follow</h4><ul><li><a href="https://www.instagram.com/kubo.designstudio" target="_blank" rel="noopener">Instagram ↗</a></li><li><a href="https://www.linkedin.com/company/kubo-design-studio" target="_blank" rel="noopener">LinkedIn ↗</a></li><li><a href="/" hreflang="it" lang="it">Sito in italiano</a></li></ul></div>
  </div><div class="legal"><span>© 2026 KUBO Design. All rights reserved.</span><span><a href="privacy.html">Privacy</a> · <a href="privacy.html#cookies">Cookies</a> · <a href="#" data-cookie-prefs>Cookie preferences</a></span></div></div>`;
  if(!document.body.dataset.nofoot)document.body.append(ft);

  /* Privati / Business mode, remembered per viewer */
  let mode='casa';try{const m=localStorage.getItem('kubo.mode');if(m==='biz'||m==='casa')mode=m;}catch(e){}
  if(location.hash==='#business')mode='biz';if(location.hash==='#privati')mode='casa';
  const setMode=m=>{mode=m;document.documentElement.dataset.mode=m;try{localStorage.setItem('kubo.mode',m);}catch(e){}
    document.querySelectorAll('.seg [data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));
    document.dispatchEvent(new CustomEvent('kubo:mode',{detail:m}));};
  document.addEventListener('click',e=>{const b=e.target.closest('.seg [data-mode]');if(b)setMode(b.dataset.mode);});
  setMode(mode);
  window.KUBO={get mode(){return mode},setMode};

  /* reveal on scroll */
  const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}}),{rootMargin:'0px 0px -8% 0px'}):null;
  document.querySelectorAll('.rv').forEach(el=>io?io.observe(el):el.classList.add('in'));

  /* before / after */
  document.querySelectorAll('.ba').forEach(b=>{const r=b.querySelector('input');if(!r)return;const set=()=>b.style.setProperty('--x',r.value+'%');r.addEventListener('input',set);set();});
})();

/* contatto via mail: indirizzo non esposto nella pagina */
(function(){var u=[104,101,108,108,111],d=[107,111,108,114,115,46,115,116,117,100,105,111];
function addr(){return String.fromCharCode.apply(null,u)+String.fromCharCode(64)+String.fromCharCode.apply(null,d);}
window.kuboMail=function(subj,body){var q='?subject='+encodeURIComponent(subj||(document.documentElement.lang==='en'?'Enquiry from the KUBO website':'Richiesta dal sito KUBO'))+(body?'&body='+encodeURIComponent(body):'');location.href='mai'+'lto:'+addr()+q;};
document.addEventListener('click',function(e){var a=e.target.closest('[data-mail]');if(!a)return;e.preventDefault();kuboMail(a.dataset.mail||'');});})();
