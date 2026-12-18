
(function(){
  // put a review card through review once it scrolls into view
  var cards=document.querySelectorAll('.rc[data-review]');
  function stop(c){clearTimeout(c._t1);clearTimeout(c._t2);clearTimeout(c._t3);c.classList.remove('go')}
  function play(c){if(c.classList.contains('fail')||c.classList.contains('under'))return;stop(c);void c.offsetWidth;c.classList.add('go');
    var bt=c.querySelector('.bt'),fr=c.querySelector('.fr');if(!bt)return;
    bt.textContent='UNDER REVIEW · CHECKING THE REPLAY';if(fr)fr.textContent='FRAME 1/3';
    c._t1=setTimeout(function(){if(fr)fr.textContent='FRAME 2/3'},2800);
    c._t2=setTimeout(function(){if(fr)fr.textContent='FRAME 3/3'},3400);
    c._t3=setTimeout(function(){bt.textContent='DECISION STANDS';if(fr)fr.textContent='WORKING SHOWN'},4100);}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){play(e.target);io.unobserve(e.target)}})},{threshold:.45});
    cards.forEach(function(c){io.observe(c)});}else{cards.forEach(play)}
  document.querySelectorAll('[data-rerun]').forEach(function(b){b.addEventListener('click',function(){play(document.getElementById(b.dataset.rerun))})});
  document.querySelectorAll('.menu .panel a').forEach(function(a){a.addEventListener('click',function(){a.closest('details').removeAttribute('open')})});
  // staffing calculator
  var form=document.getElementById('calcForm');if(!form)return;
  var g=function(id){return parseFloat(document.getElementById(id).value)};
  var n=function(x){return x.toLocaleString('en-US',{maximumFractionDigits:2})};
  var card=document.getElementById('calcCard'),tm;
  function calc(){
    var o=g('orders'),s=g('share'),r=g('rate'),p=g('prate');
    var ok=o>0&&s>0&&s<=40&&r>0&&p>0;
    card.classList.toggle('under',!ok);
    card.querySelectorAll('.chk b').forEach(function(b){b.textContent=ok?'✓':'✕'});
    if(!ok){clearTimeout(tm);stop(card);document.getElementById('riders').textContent='?';
      document.getElementById('wSource').textContent=(s>40?'Source · a peak share above 40% is not believable for one hour':'Source · waiting for a valid peak share (0–40%)');
      document.getElementById('wMath').textContent='Math · not run: an input is missing or out of range';
      document.getElementById('wAssume').textContent='Assumptions · not checked';
      document.getElementById('verdict').textContent='';
      card.querySelector('.bt').textContent='UNDER REVIEW · CHECK THE INPUTS';card.querySelector('.fr').textContent='NO DECISION';document.getElementById('pk').textContent='';return;}
    var peak=o*s/100,riders=Math.ceil(peak/r-1e-9),pickers=Math.ceil(peak/p-1e-9);
    document.getElementById('riders').textContent=riders;
    document.getElementById('wSource').textContent='Source · '+n(s)+'% of daily orders land in the busiest hour';
    document.getElementById('wMath').textContent='Math · '+n(o)+' × '+n(s)+'% = '+n(peak)+' orders ÷ '+n(r)+' per rider = '+riders;
    document.getElementById('wAssume').textContent='Assumptions · '+n(r)+' deliveries per rider per hour, rounded up';
    document.getElementById('pk').textContent='and '+pickers+' pickers (⌈'+n(peak)+' ÷ '+n(p)+'⌉), so the peak is never short.';
    document.getElementById('verdict').textContent='Decision stands';
    clearTimeout(tm);tm=setTimeout(function(){play(card)},350);
  }
  ['orders','share','rate','prate'].forEach(function(id){document.getElementById(id).addEventListener('input',calc)});
  calc();
})();
