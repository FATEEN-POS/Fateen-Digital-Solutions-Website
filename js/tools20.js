/* حاسبات فطين + منشئ طلب عرض السعر */
(function(){
function $(s,r){return (r||document).querySelector(s)}
function n(el){var v=parseFloat(String(el.value).replace(/[^\d.]/g,''));return isFinite(v)?v:0}
function fmt(x,d){return x.toLocaleString('en-US',{maximumFractionDigits:d==null?2:d,minimumFractionDigits:0})}
var WA='https://wa.me/201273929303?text=';

/* --- حاسبة سعر الوجبة --- */
var D=$('#dish-calc');
if(D){
  var out=$('#dish-out');
  function dish(){
    var ing=n($('#d-ing')),ovh=n($('#d-ovh')),mg=n($('#d-mg')),cur=n($('#d-cur'));
    var cost=ing+ovh,msg='';
    if(cost<=0){out.innerHTML='<p class="n20-hint">اكتب تكلفة الخامات عشان تظهر النتيجة.</p>';return}
    if(mg<0||mg>=100){out.innerHTML='<p class="n20-hint">هامش الربح لازم يكون بين 0 و 99%.</p>';return}
    var price=cost/(1-mg/100),profit=price-cost;
    var h='<div class="n20-big"><small>السعر المقترح</small><b>'+fmt(price,2)+' ج.م</b></div>'+
      '<ul class="n20-kv"><li><span>التكلفة الكلية للوجبة</span><b>'+fmt(cost)+' ج.م</b></li>'+
      '<li><span>ربحك في الوجبة</span><b>'+fmt(profit)+' ج.م</b></li>'+
      '<li><span>نسبة الخامات من السعر</span><b>'+fmt(ing/price*100,1)+'%</b></li></ul>';
    if(cur>0){
      var cp=cur-cost,cm=cp/cur*100;
      h+='<p class="n20-note '+(cp<0?'bad':'')+'">بسعرك الحالي ('+fmt(cur)+' ج.م): '+(cp<0?'بتخسر ':'ربحك ')+fmt(Math.abs(cp))+' ج.م في الوجبة، يعني هامش '+fmt(cm,1)+'%.</p>'}
    out.innerHTML=h}
  D.addEventListener('input',dish);dish();
}

/* --- حاسبة FIFO --- */
var F=$('#fifo-calc');
if(F){
  var fo=$('#fifo-out');
  function fifo(){
    var b=[];for(var i=1;i<=3;i++){var q=n($('#f-q'+i)),c=n($('#f-c'+i));if(q>0)b.push({q:q,c:c})}
    var sq=n($('#f-sq')),sp=n($('#f-sp'));
    var tq=b.reduce(function(a,x){return a+x.q},0);
    if(!b.length||sq<=0){fo.innerHTML='<p class="n20-hint">اكتب دفعة شراء واحدة على الأقل وكمية البيع.</p>';return}
    if(sq>tq){fo.innerHTML='<p class="n20-note bad">كمية البيع ('+fmt(sq)+') أكبر من المخزون المتاح ('+fmt(tq)+').</p>';return}
    var left=sq,fc=0;b.forEach(function(x){var t=Math.min(left,x.q);fc+=t*x.c;left-=t});
    var tv=b.reduce(function(a,x){return a+x.q*x.c},0),avg=tv/tq,ac=avg*sq,rev=sq*sp;
    var fp=rev-fc,ap=rev-ac,diff=fp-ap;
    fo.innerHTML='<div class="n20-big"><small>الربح الحقيقي (FIFO)</small><b>'+fmt(fp)+' ج.م</b></div>'+
      '<ul class="n20-kv"><li><span>إيراد البيع</span><b>'+fmt(rev)+' ج.م</b></li>'+
      '<li><span>التكلفة بـ FIFO (الأقدم أولًا)</span><b>'+fmt(fc)+' ج.م</b></li>'+
      '<li><span>التكلفة بمتوسط التكلفة ('+fmt(avg,2)+' للوحدة)</span><b>'+fmt(ac)+' ج.م</b></li>'+
      '<li><span>الربح بمتوسط التكلفة</span><b>'+fmt(ap)+' ج.م</b></li>'+
      '<li><span>الفرق بين الطريقتين</span><b>'+fmt(Math.abs(diff))+' ج.م</b></li></ul>'}
  F.addEventListener('input',fifo);fifo();
}

/* --- منشئ طلب عرض السعر --- */
var Q=$('#quote-form');
if(Q){
  Q.addEventListener('submit',function(e){
    e.preventDefault();
    var ps=[].slice.call(Q.querySelectorAll('input[name=p]:checked')).map(function(x){return x.value});
    if(!ps.length){var er=$('#quote-err');er.textContent='اختار منتج واحد على الأقل.';er.hidden=false;return}
    $('#quote-err').hidden=true;
    var t='أهلًا، عايز عرض سعر\nنوع النشاط: '+Q.biz.value+'\nالمنتجات: '+ps.join('، ')+'\nعدد الفواتير في اليوم: '+Q.inv.value+'\nعدد الفروع/الأجهزة: '+Q.dev.value;
    if(window.gtag)try{gtag('event','quote_request',{page:location.pathname})}catch(x){}
    window.open(WA+encodeURIComponent(t),'_blank','noopener')});
}
})();
