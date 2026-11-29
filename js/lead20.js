/* نموذج احجز ديمو: بيبعت للـendpoint لو موجود، وإلا بيفتح واتساب برسالة جاهزة */
(function(){
var f=document.getElementById('demo-form');if(!f)return;
var C=window.FATEEN_CFG||{},er=document.getElementById('demo-err'),ok=document.getElementById('demo-ok'),btn=f.querySelector('button[type=submit]');
function err(m){er.textContent=m;er.hidden=false;er.focus&&er.focus()}
function wa(p){
  var t='أهلًا، عايز أحجز ديمو لفطين\nالاسم: '+p.name+'\nالنشاط: '+p.biz+(p.city?'\nالمدينة: '+p.city:'')+'\nالمنتج: '+p.product+(p.time?'\nأنسب وقت: '+p.time:'')+(p.msg?'\n'+p.msg:'')+'\nرقمي: '+p.phone;
  window.open('https://wa.me/'+(C.wa||'201273929303')+'?text='+encodeURIComponent(t),'_blank','noopener')}
function done(){f.hidden=true;ok.hidden=false;ok.scrollIntoView({behavior:'smooth',block:'center'});
  try{if(window.gtag)gtag('event','generate_lead',{page:location.pathname});if(window.fbq)fbq('track','Lead');if(window.ttq)ttq.track('SubmitForm')}catch(e){}}
f.addEventListener('submit',function(e){
  e.preventDefault();er.hidden=true;
  if(f.website.value)return; /* honeypot */
  var p={name:f.name.value.trim(),biz:f.biz.value.trim(),phone:f.phone.value.trim().replace(/[\s-]/g,''),city:f.city.value.trim(),
    product:f.product.value,time:f.time.value,msg:f.msg.value.trim(),src:(function(){try{return sessionStorage.getItem('fd-src')}catch(x){return ''}})(),page:location.href};
  if(p.name.length<2){err('اكتب اسمك من فضلك');f.name.focus();return}
  if(p.biz.length<2){err('اكتب اسم أو نوع نشاطك');f.biz.focus();return}
  if(!/^(\+?20|0)?1[0125]\d{8}$/.test(p.phone)){err('اكتب رقم موبايل مصري صحيح، مثال: 01273929303');f.phone.focus();return}
  if(!C.formEndpoint){wa(p);done();return}
  btn.disabled=true;
  fetch(C.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)})
    .then(function(r){if(!r.ok)throw 0;done()})
    .catch(function(){btn.disabled=false;err('حصلت مشكلة في الإرسال. ابعتلنا على واتساب مباشرة وهنرد عليك.');})
});
})();
