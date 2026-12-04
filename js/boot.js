/* AWS Technical Essentials — js/boot.js (ADR-003)
   Loads only the texts of the language in use and, after them, the application, in this order.
   Classic scripts inserted with async=false run in insertion order, also on file://.
   The other language is downloaded only when the user switches (window.K8S_loadLang). */
(function(){
  var l,q=/[?&]lang=(en|km)\b/.exec(location.search);
  if(q){l=q[1];try{localStorage.setItem('aws-lang',l)}catch(e){}}  // ?lang=en|km
  else try{l=localStorage.getItem('aws-lang')}catch(e){}
  if(l!=='en'&&l!=='km')l=(navigator.language||'en').toLowerCase().indexOf('km')===0?'km':'en';
  window.K8S_LANG=l;
  try{if(localStorage.getItem('aws-side')==='0')document.body.classList.add('sidecol')}catch(e){}  // side menu collapsed
  var BUILD='20261204a';  // bump when files change so browsers do not serve stale copies
  function add(src,cb){var s=document.createElement('script');s.src=src+(src.indexOf('?')<0?'?v='+BUILD:'');s.async=false;if(cb){s.onload=cb;s.onerror=cb}document.head.appendChild(s)}
  ['i18n/'+l+'.js','js/content.js','js/renderer.js','js/quiz.js','js/exam.js','js/certpath.js','js/ui.js'].forEach(function(src){add(src)});
  // Loads extra scripts on demand (knowledge-check and mock-exam data); cb runs once every one has loaded or failed.
  window.K8S_load=function(srcs,cb){var n=srcs.length;srcs.forEach(function(src){add(src,function(){if(--n===0&&cb)cb()})})};
  window.K8S_loadLang=function(lang,cb){
    if(window.TXT&&window.TXT[lang]&&window.TXT[lang].les){cb();return}
    add('i18n/'+lang+'.js',cb);
  };
})();
