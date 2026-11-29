/* فطين: مصدر الزيارة + تتبع اختياري + آراء العملاء + الأسعار */
(function(){
var C=window.FATEEN_CFG||{};

/* 1) مصدر الزيارة: بيتسجّل في الجلسة وبيتضاف لرسالة واتساب عشان تعرف العميل جه منين */
function refSrc(){var r=document.referrer;if(!r)return 'direct';
  try{var h=new URL(r).hostname;if(h===location.hostname)return 'direct';
    if(/google\./.test(h))return 'google-organic';
    if(/facebook|fb\.com|instagram|tiktok|youtube|linkedin|t\.co|twitter/.test(h))return h.replace('www.','');
    return 'referral:'+h}catch(e){return 'direct'}}
var SRC='direct';
try{var q=new URLSearchParams(location.search),s=sessionStorage,u=q.get('utm_source');
  if(u){s.setItem('fd-src',[u,q.get('utm_medium'),q.get('utm_campaign')].filter(Boolean).join('/'))}
  else if(!s.getItem('fd-src')){s.setItem('fd-src',refSrc())}
  SRC=s.getItem('fd-src')||'direct'}catch(e){}
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');
  if(!a||a.getAttribute('data-src'))return;
  if(a.href.indexOf('text=')>-1){a.href=a.href+encodeURIComponent('\n[المصدر: '+SRC+']')}
  a.setAttribute('data-src','1');
  try{if(window.fbq)fbq('track','Contact');if(window.ttq)ttq.track('Contact')}catch(x){}
},true);

/* 2) تتبع اختياري: بيشتغل بس لو الأرقام موجودة في config.js */
if(C.ga4){
  var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(C.ga4);document.head.appendChild(g);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());gtag('config',C.ga4,{traffic_source:SRC});
}
if(C.metaPixel){
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',C.metaPixel);fbq('track','PageView');
}
if(C.tiktokPixel){
  !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=i,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var o=document.createElement("script");o.type="text/javascript",o.async=!0,o.src=i+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(o,a)};ttq.load(C.tiktokPixel);ttq.page()}(window,document,"ttq");
}

/* 3) آراء العملاء: بتظهر بس لو فيه آراء حقيقية في config.js */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ready(f){if(document.readyState!=='loading')f();else document.addEventListener('DOMContentLoaded',f)}
ready(function(){
  var box=document.getElementById('reviews20');
  if(box&&C.reviews&&C.reviews.length){
    var h='<div class="wrap"><h2>كلام عملائنا</h2><div class="n20-grid">';
    C.reviews.slice(0,6).forEach(function(r){
      h+='<figure class="n20-card"><blockquote>«'+esc(r.text)+'»</blockquote><figcaption><b>'+esc(r.name)+'</b>'+(r.biz?' · '+esc(r.biz):'')+'</figcaption></figure>'});
    h+='</div></div>';box.innerHTML=h;box.hidden=false;
  }
  /* 4) الأسعار */
  var P=C.prices||{};
  document.querySelectorAll('[data-price]').forEach(function(el){
    var p=P[el.getAttribute('data-price')];
    if(p&&p.from){el.innerHTML='<b>'+(p.exact?'':'يبدأ من ')+esc(p.from)+'</b>'+(p.note?'<small>'+esc(p.note)+'</small>':'')}
  });
  /* 5) لينك جوجل */
  document.querySelectorAll('[data-gbp]').forEach(function(a){if(C.googleBusinessUrl)a.href=C.googleBusinessUrl});
});
})();
