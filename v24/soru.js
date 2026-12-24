// ================= V24 · Canlı soru-cevap =================
// Bütün tepkiler her şık için aynıdır; ön ve son testte doğru yanıta dair ipucu vermez.
const satir24=new Map()
function satirla24(g,s,mw,b){const key=s+'|'+mw+'|'+b;if(satir24.has(key))return satir24.get(key);g.font='700 '+b+'px "Trebuchet MS",sans-serif';const L=[];let a='';for(const w of s.split(' ')){const n=a?a+' '+w:w;if(a&&g.measureText(n).width>mw){L.push(a);a=w}else a=n}L.push(a);if(satir24.size>60)satir24.clear();satir24.set(key,L);return L}
// Konuşma balonu: kuyruğu konuşana iner, metin harf harf gelir.
function balonYazi24(g,s,x,y,{mw=96,b=5.4,q=1e4,sol=0,sag=1e4,renk='#fffbe7',ust=-1e4}={}){
 const L=satirla24(g,s,mw,b);g.font='700 '+b+'px "Trebuchet MS",sans-serif'
 const w=Math.max(...L.map(l=>g.measureText(l).width))+b*1.8,h=L.length*b*1.24+b*1.1,X=Math.max(sol+2,Math.min(sag-w-2,x-w/2)),Y=Math.max(ust+2,y-h-5)
 g.fillStyle='#2a2547';g.fillRect(X,Y-1,w,h+2);g.fillRect(X-1,Y,w+2,h);g.fillRect(x-3,Y+h,6,3);g.fillRect(x-2,Y+h+3,4,2);g.fillStyle=renk;g.fillRect(X,Y,w,h);g.fillRect(x-2,Y+h-1,4,3);g.fillRect(x-1,Y+h+2,2,2)
 g.fillStyle='#1f2a47';g.textAlign='left';g.textBaseline='middle';let n=q;L.forEach((l,k)=>{if(n>0)g.fillText(l.slice(0,n),X+b*.9,Y+b*1.1+k*b*1.24);n-=l.length+1})
}
const onay24=(t,a,sure=1.3)=>t!=null&&t-a>=0&&t-a<sure&&Math.sin((t-a)*13)>0?1:0
const jest24=(t,k=0)=>t==null?'':['isaret','','kaldir','','','isaret',''][Math.floor((t+k*2.3)/1.15)%7]
// Odanın kendi hayatı: pencere ışığı, toz, buhar
const arkaplanEski24=arkaplan17
arkaplan17=function(g,yer,t){
 arkaplanEski24(g,yer,t);const s=t??3
 g.save();g.globalCompositeOperation='lighter';for(const [x,k] of [[126,0],[268,1]]){g.fillStyle='rgba(255,226,150,'+(.075+.02*Math.sin(s*.6+k))+')';g.beginPath();g.moveTo(x,74);g.lineTo(x+22,74);g.lineTo(x+58,196);g.lineTo(x+16,196);g.fill()}g.restore()
 for(let k=0;k<14;k++){const f=(s*.045+k*.071)%1,x=130+k*13%170+Math.sin(s*.5+k)*7,y=188-f*96;g.globalAlpha=Math.sin(f*Math.PI)*.55;box16(g,x,y,1,1,'#fff3c4');g.globalAlpha=1}
}
const esyaEski24=esya17
esya17=function(g,yer,t){
 esyaEski24(g,yer,t);const s=t??2,x=[178,176,221,181,205,196][yer]
 box16(g,x,126,6,6,C16.ink);box16(g,x+1,127,4,4,'#fffbe7');box16(g,x+6,128,2,3,C16.ink);for(let k=0;k<3;k++){const f=(s*.5+k/3)%1;g.globalAlpha=.6*(1-f);box16(g,x+2+Math.sin(f*7+k)*2,124-f*13,2,2,'#ffffff');g.globalAlpha=1}
}
// ---------- Ön test odaları ----------
odaSahne17=function(i,soz){
 const p=perde17(),[a,b]=ikili17[i];if(p.oda!==i)p.odaBas=p.t;p.oda=i;const t0=p.odaBas
 p.secim24=null;p.dusun24=false
 p.sc=(g,w,h,t,top)=>oda17(g,w,h,top,oda17no[i],i,t,()=>{
  const u=t==null?1:Math.min(1,(t-t0)/1.25),e=ease16(u),x0=108,x1=192,X=yumus17(x0,x1,e),S=p.secim24,sn=S&&t!=null?t-S.t:9,yazar=soz.note||!!S&&sn>.7
  const kim=(who,x,y,k)=>{const ben=soz.who===who,konus=p.konus&&ben;kisi17(g,who,x,y,t,{yon:1,left:true,talk:konus,el:konus&&!soz.note?jest24(t,k):!ben&&t!=null&&(t+k*3)%9<1.6?'dusun':'',note:ben&&yazar,hy:S?onay24(t,S.t+(ben?.5:.8)):!ben&&p.konus?onay24(t==null?null:t%5,2.2,.8):0})}
  if(b!=null)kim(b,270,157,1)
  kim(a,242,172,0)
  if(i!==0&&i!==5&&a!==0&&b!==0)kisi17(g,0,148,158,t,{yon:1,note:soz.yazdi||!!S&&sn>.9,hy:S?onay24(t,S.t+1,.8):0,el:!S&&t!=null&&(t+4)%11<1.4?'kasi':''})
  kisi17(g,-1,X,yumus17(177,173,e),t,{yon:1,way:u<1?(X-x0)+1:0,talk:!!S&&sn<Math.min(2,S.s.length/34),el:S?(sn<1.1?'isaret':''):p.dusun24?'dusun':'',hy:p.dusun24&&!S&&t!=null&&Math.sin(t*2.4)>.5?1:0})
  if(S)balonYazi24(g,S.s,X-4,133,{mw:112,q:t==null?1e4:Math.floor(sn*46),sol:205-Math.min(95,w/2/g.getTransform().a),ust:146-top*.56/g.getTransform().a})
  else if(p.dusun24&&t!=null)balonYazi24(g,'.'.repeat(1+Math.floor(t*2.4)%3),X+2,134,{mw:30,b:7})
 })
}
// ---------- Şıklar: dağıtma, düşünme, seçme, sürükleme, uçup deftere girme ----------
const tepkiAl24=post=>{if(!post)return per17;return kurul24}
const kurul24={secim24:null,dusun24:false,bas:0}
let ucus24=null
function gonder24(devam,birak){
 if(ucus24){ucus24();return}
 const s=document.querySelector('.choices69 .choice[aria-pressed=true]')
 if(!s||reduced()||!s.animate)return devam()
 const r=birak||s.getBoundingClientRect(),h=(document.querySelector('.kutu17:not([hidden]) .portre17')||document.querySelector('.kurul24')||s).getBoundingClientRect(),c=s.cloneNode(true),dal=document.querySelector('.perde17,.exchange14')
 c.className='choice ucan24';c.removeAttribute('onclick');c.setAttribute('aria-hidden','true');c.tabIndex=-1;c.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';dal.append(c);s.classList.add('giden24')
 const dx=h.left+h.width*.62-r.left-r.width/2,dy=h.top+h.height*.75-r.top-r.height/2
 const son=()=>{clearTimeout(z);c.remove();if(ucus24!==son)return;ucus24=null;if(dal.isConnected&&s.isConnected)devam()}
 c.animate([{transform:'none',opacity:1},{transform:'translate('+dx*.35+'px,'+(dy*.35-34)+'px) scale(.72) rotate(-3deg)',opacity:1,offset:.5},{transform:'translate('+dx+'px,'+dy+'px) scale(.1)',opacity:.5}],{duration:560,easing:'ease-in',fill:'forwards'})
 const z=setTimeout(son,600);ucus24=son
}
function kartlar24(post,kap,gitYaz){ // kap: kartların kabı, gitYaz: onay düğmesinin asıl işi
 const kart=[...kap.querySelectorAll('.choices69 .choice')],gold=kap.querySelector('.nav69 .gold69'),durum=()=>tepkiAl24(post)
 gold.removeAttribute('onclick');gold.onclick=()=>gonder24(gitYaz)
 kart.forEach((el,j)=>{
  el.style.setProperty('--j',j);el.dataset.no=j+1
  const dus=v=>{const d=durum();if(d)d.dusun24=v}
  el.addEventListener('pointerenter',()=>dus(true));el.addEventListener('pointerleave',()=>dus(false));el.addEventListener('focus',()=>dus(true));el.addEventListener('blur',()=>dus(false))
  // Fareyle kartı tutup konuşulan kişiye bırakmak da yanıtlar
  el.addEventListener('pointerdown',e=>{
   if(e.pointerType!=='mouse'||e.button||ucus24)return
   const r=el.getBoundingClientRect(),x=e.clientX,y=e.clientY;let c=null
   const sahne=()=>(post?document.querySelector('.kurul24'):per17?.cv)?.getBoundingClientRect(),ust=v=>{const s=sahne(),k=post?s?.bottom:per17?.kutu.getBoundingClientRect().top;return s&&v>s.top&&v<k}
   const git=v=>{if(!c){if(Math.hypot(v.clientX-x,v.clientY-y)<9)return;c=el.cloneNode(true);c.className='choice ucan24 tutulan24';c.removeAttribute('onclick');c.setAttribute('aria-hidden','true');c.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px';kap.append(c);el.classList.add('giden24')}
    c.style.transform='translate('+(v.clientX-x)+'px,'+(v.clientY-y)+'px) scale(.92) rotate(-1.5deg)';(post?document.querySelector('.kurul24'):per17?.el)?.classList.toggle('birak24',ust(v.clientY))}
   const bit=v=>{removeEventListener('pointermove',git);removeEventListener('pointerup',bit);removeEventListener('pointercancel',bit);document.querySelectorAll('.birak24').forEach(a=>a.classList.remove('birak24'));if(!c)return
    const q=c.getBoundingClientRect(),tut=v.type==='pointerup'&&ust(v.clientY)&&el.isConnected;c.remove();el.classList.remove('giden24')
    addEventListener('click',a=>{a.stopPropagation();a.preventDefault()},{capture:true,once:true});setTimeout(()=>{},0)
    if(tut){answerQuiz(post,+kap.dataset.soru24,j);setTimeout(()=>gonder24(gitYaz,q),reduced()?0:650)}
   }
   addEventListener('pointermove',git);addEventListener('pointerup',bit);addEventListener('pointercancel',bit)
  })
 })
}
const cevap24=answerQuiz
answerQuiz=function(post,n,j){
 cevap24(post,n,j);const d=tepkiAl24(post);if(!d)return
 const s=D.tests[n]['o'+(post?'post':'pre')][j];d.dusun24=false;d.secim24={s,t:post?performance.now()/1000:per17.t}
 per17?.calm?.()
}
const soruEski24=soru17
soru17=function(n){
 ucus24=null;soruEski24(n);const p=per17;p.kutu.dataset.soru24=n
 kartlar24(false,p.kutu,()=>soyle17(n))
 const j=letters.indexOf(G.pre[n]);if(j>=0)p.secim24={s:D.tests[n].opre[j],t:p.t-9}
}
// 1–4 (son testte A–D de olur) kart seçer. Tek dinleyici, yalnız soru açıkken çalışır.
addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||''))return
 const kap=document.querySelector('.kutu17:not([hidden]) .choices69,.exchange14 .choices69');if(!kap||ucus24)return
 let j='1234'.indexOf(e.key);if(j<0&&kap.closest('.exchange14'))j='abcd'.indexOf(e.key.toLowerCase());if(j<0||!e.key)return
 const b=kap.querySelectorAll('.choice')[j];if(b){e.preventDefault();b.click();b.focus({preventScroll:true})}
})
// ---------- Son test: kurul masası ----------
function kurulCiz24(id){return (g,t,W)=>{
 const D24=kurul24,k=Math.max(W/330,100/112),X0=W/2-205*k,Y0=50-143*k,q=t==null?9:t-D24.bas,S=D24.secim24,sn=S&&t!=null?t-S.t:9,konus=t!=null&&q<2.4&&!S
 g.save();g.translate(X0,Y0);g.scale(k,k);const im=art9('room1');g.fillStyle='#3c3157';g.fillRect(-200,0,900,270);if(im.naturalWidth)g.drawImage(im,0,0,410,270)
 view16=[0,0,410,270];arkaplan17(g,4,t);esya17(g,4,t)
 const yer=[[4,205,121],[3,170,126],[2,240,126],[1,132,152],[0,278,152]].sort((a,b)=>a[2]-b[2])
 for(const [who,x,y] of yer){const ben=who===id;if(y<130){g.save();g.beginPath();g.rect(0,0,410,136);g.clip()}
  kisi17(g,who,x,y+(y<130?14:14),t,{yon:y<130?0:1,left:x>205,talk:ben&&konus,el:ben&&konus?jest24(t,who):!ben&&t!=null&&(t+who*2.7)%11<1.7?'dusun':'',note:!!S&&sn>.5+who*.12&&y>130,hy:S?onay24(t,S.t+.45+who*.12):0});if(y<130)g.restore()
  if(ben&&!S)box16(g,x-2,y-36+(t==null?0:Math.sin(t*4)*1.5),5,3,C16.gold)}
 kisi17(g,-1,205,186,t,{yon:2,el:S&&sn<1.1?'kaldir':'',hy:D24.dusun24&&t!=null&&Math.sin(t*2.4)>.5?1:0})
 if(S)balonYazi24(g,S.s,205,150,{mw:128,q:t==null?1e4:Math.floor(sn*46),ust:143-50/k})
 else if(D24.dusun24&&t!=null)balonYazi24(g,'.'.repeat(1+Math.floor(t*2.4)%3),205,152,{mw:30,b:7})
 g.restore()
}}
const degis24=exchange14
exchange14=function(post,n){
 ucus24=null;degis24(post,n);if(!post)return
 const ana=document.querySelector('.exchange14'),h=ana?.querySelector('.hall14');if(!h)return
 hazirla17();const id=voices14[n],j=letters.indexOf(G.post[n]);Object.assign(kurul24,{bas:performance.now()/1000,dusun24:false,secim24:j<0?null:{s:D.tests[n].opost[j],t:performance.now()/1000-9}})
 h.innerHTML='';h.classList.add('kurul24');h.setAttribute('aria-hidden','true');koy18(h,'kurul',10,kurulCiz24(id)).cv.style.height='100%'
 const gold=ana.querySelector('.nav69 .gold69'),is=gold.getAttribute('onclick');ana.dataset.soru24=n
 kartlar24(true,ana,()=>is==='ratify14()'?ratify14():ask(true,n+1))
}
// ---------- Selin'in incelemesi ----------
const selinD24={t:-9,iyi:null,s:'',j:0,step:0}
const selinSoz24=['İki dosyayı yan yana koyalım.','Bir de tanığı dinleyelim.','Ne gördün, kimden kanıt istersin?','Kayıt dereceyi destekliyor mu?','Notun dosyada.']
function selinCiz24(g,t,W){
 const d=selinD24,s=t??3,q=t==null?9:t-d.t,k=1.55,id=[0,1,3][d.j]
 g.fillStyle='#5b6ea8';g.fillRect(0,0,W+1,62);for(let x=6;x<W;x+=26)box16(g,x,0,1,62,'#52649b')
 frame16(g,W/2-23,8,46,30,'#bfeaf2');box16(g,W/2-22,28,44,9,'#39bfca');box16(g,W/2-22+(s*4)%34,14,9,3,'#ffffff');box16(g,W/2,9,1,28,C16.wood)
 box16(g,0,60,W+1,3,'#3b4a7c');box16(g,0,63,W+1,38,'#c98e62');for(let y=70;y<101;y+=9)box16(g,0,y,W+1,1,'#b67a50')
 frame16(g,8,14,30,40,'#8a4a35');for(let j=0;j<3;j++)for(let a=0;a<6;a++)box16(g,11+a*4,17+j*12,3,9,flags16[(j+a)%4])
 for(let a=0;a<8;a++){const f=(s*.05+a*.13)%1;g.globalAlpha=Math.sin(f*3.14)*.5;box16(g,W/2-30+a*11+Math.sin(s*.4+a)*5,80-f*66,1,1,'#fff3c4');g.globalAlpha=1}
 const uc=d.step===1,kisi=(who,x,o)=>{g.save();g.translate(x,92);g.scale(k,k);kisi17(g,who,0,0,t,o);g.restore()}
 const konus=t!=null&&q<1.9
 kisi(4,W*.27,{yon:1,talk:konus&&d.kim!==1,el:konus&&d.iyi==null?jest24(t):'',note:!konus,hy:d.iyi?onay24(t,d.t,1.4):0,hx:d.iyi===false&&q<1.3?Math.round(Math.sin(q*15)):0})
 if(uc)kisi(id,W*.83,{yon:1,left:true,talk:t!=null&&t%7<2.4&&!konus,el:t!=null&&t%7<2.4?jest24(t,2):''})
 kisi(-1,uc?W*.62:W*.72,{yon:1,left:true,el:d.iyi===false&&q<2.2?'kasi':d.iyi&&q<1.6?'sevin':t!=null&&(t+2)%8<1.6?'dusun':''})
 box16(g,W*.45-20,80,40,4,C16.ink);box16(g,W*.45-19,81,38,2,'#c98352');for(const x of [-17,14])box16(g,W*.45+x,84,3,12,C16.ink);box16(g,W*.45-13,76,11,4,'#fffbe7');box16(g,W*.45+2,75,11,5,'#64e5c1')
 if(q<3.4)balonYazi24(g,d.s,W*.27+4,38,{mw:Math.min(170,W*.5),b:10,q:t==null?1e4:Math.floor(q*40),sol:0,sag:W,renk:d.iyi==null?'#fffbe7':d.iyi?'#dff8ec':'#ffe9d2'})
 if(d.iyi&&q<1.5)for(let a=0;a<10;a++){g.globalAlpha=1-q/1.5;box16(g,W*.27+Math.cos(a*2.4)*(10+q*26),44+Math.sin(a*2.4)*(6+q*14)+q*q*9,2,2,flags16[a%4]);g.globalAlpha=1}
}
const selinSoyle24=(s,iyi=null)=>Object.assign(selinD24,{t:performance.now()/1000,s,iyi})
const selinEski24=selin21
selin21=function(j,step){
 const yeni=selinD24.j!==j||selinD24.step!==step||!$('guide')?.open
 selinEski24(j,step);selinD24.j=j;selinD24.step=step;const h=document.querySelector('#guide .selin21 header');if(!h)return
 hazirla17();const k=document.createElement('div');k.className='selinSahne24';k.setAttribute('aria-hidden','true');h.after(k);koy18(k,'selin',118,selinCiz24)
 if(yeni)selinSoyle24(selinSoz24[step],step===4?true:null)
}
const cozEski24=resolve12
resolve12=function(j,k){cozEski24(j,k);const a=B.audit63?.[j];if(a?.quote)selinSoyle24(a.fixed12?'Evet, kayıt da bunu söylüyor.':'Kaydı tekrar karşılaştıralım.',!!a.fixed12)}
const dereceEski24=grade14
grade14=function(j,k){const v=dereceEski24(j,k),a=B.audit63?.[j];if(a)selinSoyle24(a.g14?'Derece kayıtla uyuşuyor.':'Bu dereceyi kayıt desteklemiyor.',!!a.g14);return v}
const secEski24=choose21
choose21=function(j,g,k){secEski24(j,g,k);selinSoyle24(g?'Tamam, ondan isteyelim.':'Not aldım.')}
// ---------- Karşılıklı konuşma penceresi ----------
const konus24={id:0,t:0,cevap:false,boy:1};let yazi24=0
function konusan24(who){return (g,t,W)=>{
 g.clearRect(0,0,W+1,101);const q=t==null?9:t-konus24.t,once=konus24.cevap?1.1:0,ben=who===-1,konus=ben?konus24.cevap&&q<1.1:q>once&&q<once+konus24.boy
 g.save();g.translate(W/2,96);g.scale(2.55,2.55);kisi17(g,ben?-1:konus24.id,0,0,t,{yon:1,left:!ben,talk:konus,el:konus?jest24(t,ben?1:0):t!=null&&(t+(ben?0:4))%9<1.5?(ben?'dusun':'kasi'):'',hy:!konus&&q<once+konus24.boy&&t!=null?onay24(t%3.2,1.4,.7):0});g.restore()
}}
const sahneEski24=scene69
scene69=function(id,place,art,line,actions,extra='',quote=''){
 sahneEski24(id,place,art,line,actions,extra,quote);hazirla17()
 Object.assign(konus24,{id,t:performance.now()/1000,cevap:!!quote,boy:Math.min(4.5,line.length/24)})
 const el=$('guide');el.querySelectorAll('.actors69>div').forEach((d,k)=>{if(d.querySelector('.tuval18'))return;for(const c of [...d.children])if(c.tagName!=='B')c.remove();const s=koy18(d,k?'konusB':'konusA',100,konusan24(k?id:-1));s.cv.style.height='';s.cv.classList.add('konusan24')})
 clearInterval(yazi24);const p=el.querySelector('.line69 p');if(!p||reduced())return
 let n=0;const yaz=()=>{if(!p.isConnected)return clearInterval(yazi24);n+=3;if(n>=line.length){p.textContent=line;return clearInterval(yazi24)}p.innerHTML=esc(line.slice(0,n))+'<span class="bekle17">'+esc(line.slice(n))+'</span>'};yaz();yazi24=setInterval(yaz,38);p.onclick=()=>{n=1e5}
}
// ---------- Ofiste iş dağıtımı ----------
const ofisSoz24=(k,s)=>{const p=ofis18.p?.[k];if(p)p.soz24={s,t:performance.now()/1000}}
function sozCiz24(g,p,t,W){const s=p.soz24;if(!s||t==null)return;const q=t-s.t;if(q<0||q>2.3)return;balonYazi24(g,s.s,p.x,p.y-34,{mw:62,b:5.6,q:Math.floor(q*40),sol:0,sag:W,ust:0})}
const verEski24=give55
give55=function(k,n=B.task.sel){
 const w=B.task,once=w?.assign?.[n],v=verEski24(k,n);if(B.task===w&&w?.assign&&w.assign[n]!==once&&k>=0)ofisSoz24(k,['Bende!','Hemen bakıyorum.','Tamam, alıyorum.','Hallederim.','Başlıyorum.','Bu işi biliyorum.'][n%6]);return v
}
const kararEski24=handle57
handle57=function(k){
 const w=B.task,p=w?.paused;kararEski24(k);if(!p||w.paused||!w.intervention)return
 const ad=workers55(),y=ad.indexOf(p.helper),f=ad.indexOf(p.first?.name);if(k===0){ofisSoz24(y,'Ben devralıyorum.');ofisSoz24(f,'Sağ ol!')}else ofisSoz24(f,k===1?'Kalıp bitiriyorum.':'Yarın devam ederim.')
}
// ---------- Ofis odası: ekip yerinde çalışır, oda yaşar ----------
const odaPoz24=['','','dusun','','kaldir','','','tut','','kasi']
function odaCanli24(){
 const f=document.querySelector('.floor55'),im=f?.querySelector('.roomart62');if(!im||f.querySelector('.odaCanli24'))return
 const kisiler=[...f.querySelectorAll('.people55 img')].map(e=>[e,e.src]).filter(a=>a[1].startsWith('data:image/svg'));let son=''
 const s=koy18(f,'oda',10,(g,t,W)=>{
  g.clearRect(0,0,W+1,101);const n=t??3,k=W/100
  g.globalCompositeOperation='lighter';for(const [x,y,a] of [[15,34,0],[25,28,1],[70,28,2],[80,34,3]]){const sg=x<50?1:-1;g.fillStyle='rgba(255,224,150,'+(.09+.025*Math.sin(n*.7+a))+')';g.beginPath();g.moveTo(x*k,y);g.lineTo((x+7*sg)*k,y-4);g.lineTo((x+27*sg)*k,y+38);g.lineTo((x+16*sg)*k,y+44);g.fill()}g.globalCompositeOperation='source-over'
  for(let a=0;a<18;a++){const v=(n*.04+a*.057)%1;g.globalAlpha=Math.sin(v*Math.PI)*.6;g.fillStyle='#fff3c4';g.fillRect((20+a*17%60+Math.sin(n*.4+a)*2)*k,78-v*52,.5,.5)}g.globalAlpha=1
  if(t==null)return
  const an=kisiler.map((_,a)=>{const q=t+a*4.1;return [odaPoz24[Math.floor(q/1.3)%10],+(q%3.7<.16),+(q%6.5>5.9)]}),key=an.join('|');if(key===son)return;son=key
  kisiler.forEach(([e,src],a)=>{const [el,blink,hy]=an[a],u=adres24('oda'+kisa24(src)+[el,blink,hy],[KX,KY,23,32],()=>ciz24(src,0,-1,{el,blink:!!blink,hy}));if(u)e.src=u})
 })
 s.cv.classList.add('odaCanli24');s.cv.style.height='100%';im.after(s.cv)
}
const odaEski24=room55
room55=function(...a){const v=odaEski24(...a);odaCanli24();return v}
