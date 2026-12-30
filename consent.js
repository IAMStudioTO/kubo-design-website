/* KUBO — consenso cookie. Google Analytics si carica SOLO dopo "Accetta". La scelta vale 6 mesi e si cambia da "Preferenze cookie". */
(function(){
  var GA='G-E6EYXXT2HH',KEY='kubo.consent',MESI6=1000*60*60*24*182,box=null,back=null,EN=document.documentElement.lang==='en';
  function read(){try{var c=JSON.parse(localStorage.getItem(KEY)||'null');if(c&&(c.v==='si'||c.v==='no')&&Date.now()-c.t<MESI6)return c.v;}catch(e){}return null;}
  function save(v){try{localStorage.setItem(KEY,JSON.stringify({v:v,t:Date.now()}));}catch(e){}}
  function start(){
    if(window.gtag||location.hostname!=='kubodesign.studio'&&!window.KUBO_GA_TEST)return;
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
    gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
    gtag('js',new Date());
    gtag('config',GA,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_expires:60*60*24*182});
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);
  }
  function wipe(){
    window['ga-disable-'+GA]=true;
    document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(n.indexOf('_ga')!==0)return;
      ['',location.hostname,'.'+location.hostname].forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+(d?';domain='+d:'');});});
  }
  function close(){if(box){box.remove();box=null;}if(back&&back.focus)back.focus();back=null;}
  function choose(v){var on=!!window.gtag;save(v);close();if(v==='si')start();else{wipe();if(on)location.reload();}}
  function open(focus){
    if(box)return;
    box=document.createElement('section');box.className='kc';box.setAttribute('role','region');box.setAttribute('aria-label',EN?'Cookie preferences':'Preferenze cookie');
    box.innerHTML=EN?'<button class="kc-x" type="button" data-v="no" aria-label="Close and continue without accepting">×</button>'+
      '<p><b>Cookies</b><br>With your consent we use Google Analytics to see how the site is used. If you decline or close, only technical tools stay on. <a href="privacy.html">Privacy and cookies</a></p>'+
      '<div><button type="button" data-v="no">Decline</button><button type="button" data-v="si">Accept</button></div>':'<button class="kc-x" type="button" data-v="no" aria-label="Chiudi e continua senza accettare">×</button>'+
      '<p><b>Cookie</b><br>Con il tuo consenso usiamo Google Analytics per capire come viene usato il sito. Se rifiuti o chiudi, restano solo gli strumenti tecnici. <a href="cookie.html">Cookie</a> · <a href="privacy.html">Privacy</a></p>'+
      '<div><button type="button" data-v="no">Rifiuta</button><button type="button" data-v="si">Accetta</button></div>';
    box.addEventListener('click',function(e){var b=e.target.closest('[data-v]');if(b)choose(b.dataset.v);});
    document.body.appendChild(box);if(focus)box.querySelector('div button').focus();
  }
  var css=document.createElement('style');
  css.textContent='.kc{position:fixed;z-index:35;left:max(16px,env(safe-area-inset-left,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(400px,calc(100% - 32px));box-sizing:border-box;padding:18px;border-radius:18px;background:#1D2D44;color:#F0EBD8;border:1px solid rgba(240,235,216,.22);box-shadow:0 18px 50px rgba(0,0,0,.4);font:400 14px/1.5 Inter,system-ui,sans-serif}'+
    '.kc p{margin:0;padding-right:30px}.kc b{font-weight:600;font-size:15px}.kc a{color:inherit;text-decoration:underline;text-underline-offset:3px}'+
    '.kc div{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}.kc div button{min-height:44px;border-radius:999px;border:0;background:#F0EBD8;color:#0D1321;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}'+
    '.kc .kc-x{position:absolute;top:6px;right:6px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:22px;line-height:1;cursor:pointer}'+
    '.kc button:focus-visible,.kc a:focus-visible{outline:2px solid #748CAB;outline-offset:3px}@media print{.kc{display:none}}';
  document.head.appendChild(css);
  document.addEventListener('click',function(e){var a=e.target.closest('[data-cookie-prefs]');if(!a)return;e.preventDefault();back=a;open(true);});
  var c=read();if(c==='si')start();else if(!c)open(false);
})();
