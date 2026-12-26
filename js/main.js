(function(){
var $=function(s,g){return Array.prototype.slice.call((g||document).querySelectorAll(s))},Q=function(s,g){return(g||document).querySelector(s)},tinh=matchMedia('(prefers-reduced-motion: reduce)').matches||!document.body.animate,H=document.documentElement,IO='IntersectionObserver'in window,hero=Q('.hero'),N='http://www.w3.org/2000/svg';
var nay='cubic-bezier(.3,1.6,.5,1)',MAU=['#E0668A','#F59DB6','#FFE3A3','#FFFFFF'];
function tim(m){var s=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');s.setAttribute('viewBox','-18 -17 36 32');s.setAttribute('aria-hidden','true');p.setAttribute('d','M0 12C-19-1-16-13-7-13-1-13 0-9 0-8 0-9 1-13 7-13 16-13 19-1 0 12Z');p.setAttribute('fill',m);p.setAttribute('stroke','#6B3B4A');p.setAttribute('stroke-width','3');s.appendChild(p);return s}
// ===== dung hoat hinh ngoai man hinh =====
if(IO){var im=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('ngung',!e.isIntersecting);e.target.nhin=e.isIntersecting})},{rootMargin:'60px'});$('.hero,.ro,.nghi,footer').forEach(function(s){im.observe(s)})}
// ===== mat nhin theo chuot =====
var mx=0,my=0,cho2=0,mat=$('.ng').map(function(e){return[e,e.closest('.hero,.ro,.nghi,footer')]});
function nhin(){cho2=0;mat.filter(function(m){return m[1]&&m[1].nhin!==false}).map(function(m){var r=m[0].ownerSVGElement.getBoundingClientRect(),x=mx-r.left-r.width/2,y=my-r.top-r.height*.4,d=Math.hypot(x,y)||1,k=Math.min(1,d/120);return[m[0],x/d*k*6,y/d*k*5]}).forEach(function(m){m[0].style.transform='translate('+m[1].toFixed(1)+'px,'+m[2].toFixed(1)+'px)'})}
if(!tinh)addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(!cho2)cho2=requestAnimationFrame(nhin)},{passive:true});
// ===== chop mat =====
var chop=$('.ban svg,.toa svg,.ro svg');if(!tinh)setInterval(function(){if(document.hidden)return;var k=chop.filter(function(e){return e.closest('.hero,.ro').nhin});if(!k.length)return;var e=k[Math.random()*k.length|0];e.classList.add('nhay');setTimeout(function(){e.classList.remove('nhay')},170)},900);
// ===== ten: chu thach nhun nhu keo deo =====
var h1=Q('h1'),ten=h1.textContent;h1.setAttribute('aria-label',ten);h1.innerHTML=ten.split(' ').map(function(w){return'<span class="w" aria-hidden="true">'+w.split('').map(function(c){return'<span class="c">'+c+'</span>'}).join('')+'</span>'}).join(' ');
function deo(c,tre){c.animate([{transform:'none'},{transform:'scale(1.2,.75)',offset:.2},{transform:'translateY(-22px) scale(.9,1.16)',offset:.45},{transform:'scale(1.12,.86)',offset:.7},{transform:'scale(.97,1.05)',offset:.86},{transform:'none'}],{duration:720,delay:tre||0,easing:'ease-out'})}
if(!tinh)$('.c',h1).forEach(function(c){c.addEventListener('pointerenter',function(){if(!c.getAnimations().length)deo(c)})});
// ===== mo rem khi vao trang =====
if(!tinh){$('.hero>.rem').forEach(function(r){r.animate([{transform:'scaleX(1)'},{transform:'scaleX(1)',offset:.12},{transform:'scaleX(.05)',offset:.86},{transform:'scaleX(.09)'}],{duration:1700,easing:'cubic-bezier(.6,0,.3,1)',fill:'backwards'})});
  $('.c',h1).forEach(function(c,i){c.animate([{transform:'translateY(70px) scale(.3)',opacity:0},{transform:'translateY(-18px) scale(1.06,1.1)',opacity:1,offset:.6},{transform:'scale(1.1,.88)',offset:.8},{transform:'none',opacity:1}],{duration:760,delay:850+i*60,fill:'backwards',easing:'ease-out'})});
  $('.ban').forEach(function(b,i){b.animate([{transform:'translateY(130%)'},{transform:'translateY(-9%)',offset:.7},{transform:'none'}],{duration:620,delay:1050+i*110,fill:'backwards',easing:'ease-out'})});
  Q('.noi').animate([{transform:'scale(0)',opacity:0},{opacity:1,offset:.6}],{duration:420,delay:2100,fill:'backwards',easing:nay});
  // tim roi nhe trong phong xu an
  var ro=Q('.roi'),R=[];for(var i=0;i<(innerWidth<700?7:13);i++){var t=tim(MAU[i%4]),x=innerWidth*Math.random(),s=.5+Math.random()*.6,g=Math.random()*60-30,h=hero.clientHeight;ro.appendChild(t);R.push(t.animate([{transform:'translate('+x+'px,-40px) rotate('+g+'deg) scale('+s+')'},{transform:'translate('+(x+50)+'px,'+h*.33+'px) rotate('+-g+'deg) scale('+s+')',offset:.33},{transform:'translate('+(x-30)+'px,'+h*.66+'px) rotate('+g+'deg) scale('+s+')',offset:.66},{transform:'translate('+(x+30)+'px,'+(h+30)+'px) rotate('+-g+'deg) scale('+s+')'}],{duration:11000+Math.random()*9000,delay:-Math.random()*20000,iterations:Infinity}))}
  if(IO)new IntersectionObserver(function(e){R.forEach(function(a){e[0].isIntersecting?a.play():a.pause()})}).observe(hero)}
// ===== sticker rai hai ben le, theo do rong man hinh =====
var dan=Q('.dan'),SK=['dau','bua','sao','thu','can','hoa','tho','sach','may','banh','no','carot','tim','sua'],rongcu=0,is=IO&&!tinh?new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('lac',e.isIntersecting&&!!e.target.dataset.l)})}):null;
function rai(){var W=H.clientWidth,M=dan.parentNode,r=M.getBoundingClientRect(),le=r.left+28-24;if(W===rongcu)return;rongcu=W;if(is)is.disconnect();dan.textContent='';if(le<92)return;
  var cot=Math.max(1,Math.floor(le/165)),o=le/cot,cao=M.offsetHeight,f=document.createDocumentFragment(),n=0,rd=function(k){var v=Math.sin(k*127.1+3.7)*43758.5;return v-Math.floor(v)};
  for(var b=0;b<2;b++)for(var c=0;c<cot;c++)for(var y=40+(c%2)*150+b*70,h=0;y<cao-150;y+=300,h++){n++;var s=Math.min(o-14,82+rd(n)*46),im=new Image(),x=c*o+(o-s)*rd(n+500);im.className='st';im.alt='';im.draggable=false;im.src='assets/sticker/'+SK[(h*3+c*5+b*7)%14]+'.svg';im.style.cssText='width:'+s.toFixed(0)+'px;height:'+s.toFixed(0)+'px;top:'+(y+rd(n+90)*70).toFixed(0)+'px;'+(b?'right':'left')+':'+(x-r.left).toFixed(0)+'px;--r:'+(rd(n+40)*36-18).toFixed(0)+'deg';if(n%3===0)im.dataset.l=1;f.appendChild(im);if(is)is.observe(im)}
  dan.appendChild(f)}
rai();var hr2=0;addEventListener('resize',function(){clearTimeout(hr2);hr2=setTimeout(rai,200)});
if(!tinh)document.addEventListener('click',function(e){if(e.target.classList.contains('st'))e.target.animate([{scale:'1'},{scale:'.7',offset:.2},{scale:'1.35',rotate:'200deg',offset:.6},{scale:'1',rotate:'360deg'}],{duration:620,easing:'ease-out'})});
// ===== phao tim =====
function no(x,y,n){if(tinh)return;for(var i=0;i<n;i++){(function(i){var t=tim(MAU[i%4]),a=Math.PI*2*i/n+Math.random()*.5,d=50+Math.random()*70,s=.5+Math.random()*.7;t.setAttribute('class','no2');document.body.appendChild(t);x-=0;t.animate([{transform:'translate('+(x-12)+'px,'+(y-12)+'px) scale(0)'},{transform:'translate('+(x-12+Math.cos(a)*d)+'px,'+(y-12+Math.sin(a)*d-20)+'px) scale('+s+') rotate('+(a*40)+'deg)',opacity:1,offset:.45},{transform:'translate('+(x-12+Math.cos(a)*d*1.2)+'px,'+(y+50+Math.sin(a)*d)+'px) scale('+s*.6+')',opacity:0}],{duration:900+Math.random()*300,easing:'ease-out'}).onfinish=function(){t.remove()}})(i)}}
addEventListener('pointerdown',function(e){if(e.button===0&&!e.target.closest('dialog,.toa,.nghi'))no(e.clientX,e.clientY,5)});
// ===== go bua =====
var toa=Q('.toa'),noi=Q('.noi'),LOI=['Phiên tòa bắt đầu!','Trật tự nào!','Mời hồ sơ số 1!','Bạn heo ngồi ngay ngắn!','Tòa nghỉ ăn bánh dâu!'],lan=0,bang=0;
function nhay(e,tre,cao){e.animate([{transform:'none'},{transform:'translateY(0) scale(1.1,.86)',offset:.15},{transform:'translateY(-'+cao+'px) scale(.95,1.06)',offset:.5},{transform:'translateY(0) scale(1.08,.9)',offset:.82},{transform:'none'}],{duration:560,delay:tre,easing:'ease-out'})}
toa.addEventListener('click',function(){noi.textContent=LOI[lan++%LOI.length];if(tinh||bang)return;bang=1;var o={duration:620,easing:'ease-in-out'};
  Q('.canhtay').animate([{transform:'none'},{transform:'rotate(-16deg)',offset:.35},{transform:'rotate(33deg)',offset:.6},{transform:'rotate(28deg)',offset:.75},{transform:'none'}],o);
  Q('.bua').animate([{transform:'none'},{transform:'rotate(-26deg)',offset:.35},{transform:'rotate(31deg)',offset:.6},{transform:'rotate(22deg)',offset:.75},{transform:'none'}],o).onfinish=function(){bang=0};
  noi.animate([{scale:'.6'},{scale:'1.1',offset:.6},{scale:'1'}],{duration:340,easing:'ease-out'});
  setTimeout(function(){var r=Q('.de').getBoundingClientRect();no(r.left+r.width/2,r.top,12);Q('.tho').animate([{transform:'none'},{transform:'scale(1.05,.95)',offset:.3},{transform:'none'}],{duration:300});$('.ban').forEach(function(b,i){var s=Q('svg',b);nhay(b,i*70,34);setTimeout(function(){s.classList.add('vui');setTimeout(function(){s.classList.remove('vui')},700)},i*70)})},370)});
$('.ban').forEach(function(b){b.addEventListener('pointerenter',function(){if(!tinh&&b.getAnimations().length<1)nhay(b,0,20)})});
// ===== the sinh vien nghieng theo chuot =====
var the=Q('.the');if(!tinh&&matchMedia('(hover:hover)').matches){the.addEventListener('pointermove',function(e){var r=the.getBoundingClientRect();the.style.transform='perspective(900px) rotateY('+((e.clientX-r.left)/r.width-.5)*12+'deg) rotateX('+(.5-(e.clientY-r.top)/r.height)*10+'deg)'});the.addEventListener('pointerleave',function(){the.style.transform=''})}
// ===== mo ho so khi cuon toi =====
if(!tinh&&IO){var ds=$('.the,.gtc,.hoso,.buoc li,figure:not(.buoc figure),.cuon,.cares li,.vuong li,.sai>div,.sau li,.tyle,.thu4,.vuan'),hien=function(e,tre){if(!e.classList.contains('an'))return;e.classList.remove('an');
  if(e.matches('.hoso')){Q('.giay',e).animate([{transform:'translateY(70px)',opacity:.2},{transform:'translateY(-8px)',opacity:1,offset:.7},{transform:'none'}],{duration:640,easing:'ease-out'});Q('.ro svg',e).animate([{transform:'translateY(100%)'},{transform:'translateY(100%)',offset:.3},{transform:'translateY(-5%)',offset:.75},{transform:'none'}],{duration:1000,easing:'ease-out'});Q('.trien',e).animate([{transform:'rotate(24deg) scale(2.6)',opacity:0},{transform:'rotate(-18deg) scale(.88)',opacity:1,offset:.65},{transform:'rotate(-14deg)'}],{duration:480,delay:650,fill:'backwards',easing:'ease-in'});return}
  if(e.matches('.tyle')){$('i',e).forEach(function(i,k){i.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:700,delay:k*500,fill:'backwards',easing:'ease-out'})});return}
  e.animate(e.matches('.cares li,.thu4,.sau li,.the')?[{opacity:0,scale:'.7'},{opacity:1,scale:'1.04',offset:.65},{scale:'1'}]:[{opacity:0,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:540,delay:tre||0,fill:'backwards',easing:'ease-out'})},
  io=new IntersectionObserver(function(es){var k=0;es.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);hien(x.target,k++*70)}})},{rootMargin:'0px 0px -7% 0px'});ds.forEach(function(e){if(e.getBoundingClientRect().top>innerHeight*.9){e.classList.add('an');io.observe(e)}})}
// ===== keo rem khi chuyen phan =====
var man=Q('.man'),hr=$('i',man),ban=0;
$('a[href^="#"]').forEach(function(a){a.addEventListener('click',function(ev){var h=a.getAttribute('href'),d=h==='#'?document.body:Q(h);if(tinh||ban||a.classList.contains('bo')||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;ev.preventDefault();ban=1;man.style.visibility='visible';var o={duration:340,easing:'cubic-bezier(.5,0,.4,1)',fill:'forwards'},z;
  hr.forEach(function(r){z=r.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],o)});
  z.onfinish=function(){H.style.scrollBehavior='auto';if(h==='#')scrollTo(0,0);else d.scrollIntoView();H.style.scrollBehavior='';history.pushState(null,'',h==='#'?location.pathname:h);if(h!=='#'){d.setAttribute('tabindex','-1');d.focus({preventScroll:true});d.style.outline='none'}cuon();hr.forEach(function(r){z=r.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{duration:440,easing:'cubic-bezier(.5,0,.3,1)',fill:'forwards'})});z.onfinish=function(){man.style.visibility='hidden';ban=0}}})});
// ===== thanh dieu huong =====
var nav=$('.thanh nav>a'),so=$('.so a'),tien=Q('.tien'),cho=0;
function cuon(){cho=0;var y=innerHeight*.35,T=nav.concat(so).map(function(a){return Q(a.getAttribute('href')).getBoundingClientRect().top}),j=-1,i=-1;if(T[1]<=y)j=1;else{for(var k=0;k<6;k++)if(T[k+2]<=y)i=k;if(i<0&&T[0]<=y)j=0}
  tien.style.transform='scaleX('+Math.min(1,scrollY/Math.max(1,H.scrollHeight-innerHeight))+')';[[nav,j],[so,i]].forEach(function(p){p[0].forEach(function(a,k){a.classList.toggle('dang',k===p[1]);if(k===p[1])a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')})})}
addEventListener('scroll',function(){if(!cho)cho=requestAnimationFrame(cuon)},{passive:true});addEventListener('resize',cuon);cuon();
// ===== vu an banh dau =====
var phan=Q('.phan'),VO={meo:'Tai Mèo nhọn cơ mà. Mèo được tha!',vit:'Vịt chỉ có hai chân. Vịt được tha!',cun:'Tai Cún rủ xuống. Cún được tha!',cuu:'Tai Cừu rủ sang bên. Cừu được tha!',heo:'Tai Heo nhọn mà. Heo được tha!'};
$('.nghi button').forEach(function(b){b.addEventListener('click',function(){var k=b.dataset.k,s=Q('svg',b);if(VO[k]){phan.textContent=VO[k];b.classList.add('tha');if(!tinh)s.animate([{transform:'none'},{transform:'rotate(-7deg)'},{transform:'rotate(7deg)'},{transform:'rotate(-4deg)'},{transform:'none'}],{duration:420})}
  else{phan.textContent='Đúng rồi! Gấu nhận lỗi: “Tại bánh thơm quá ạ.”';$('.nghi .tha').forEach(function(e){e.classList.remove('tha')});if(!tinh){var r=b.getBoundingClientRect();no(r.left+r.width/2,r.top+30,16);$('.nghi button').forEach(function(e,i){nhay(Q('svg',e),i*70,26)})}}})});
// ===== xem bao cao, phong to anh =====
var d=Q('#xem'),k=Q('.khung',d);
function mo(n,ds,mot){Q('#xem-ten').textContent=n;k.textContent='';k.classList.toggle('mot',mot);ds.forEach(function(s,i){var im=new Image();im.alt=mot?n:n+', trang '+(i+1);if(!mot){im.width=1100;im.height=1556;im.loading=i>1?'lazy':'eager'}im.src=s;k.appendChild(im)});H.style.overflow='hidden';d.showModal();k.scrollTop=0;if(!tinh)d.animate([{opacity:0,transform:'translateY(60px) scale(.9)'},{opacity:1,transform:'none'}],{duration:340,easing:nay})}
$('[data-bao]').forEach(function(b){b.addEventListener('click',function(){var ds=[];for(var p=1;p<=+b.dataset.trang;p++)ds.push('assets/trang/b'+b.dataset.bao+'-'+p+'.webp');mo('Báo cáo Bài '+b.dataset.bao,ds,false)})});
$('[data-anh]').forEach(function(b){b.addEventListener('click',function(){mo(Q('img',b).alt,[b.dataset.anh],true)})});
Q('#dong').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){H.style.overflow='';k.textContent=''});
})();
