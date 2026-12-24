// ================= V24 · Yürüyüş =================
// Eski çizimde karakter hep öne bakıyor, iki karede kayıyordu. Aynı figür burada parçalara ayrılır:
// kafa, gövde, iki kol, iki bacak. Önden, yandan ve arkadan sekiz adımlık döngü; kare gidilen yola bağlıdır.
const govde24=new Map(),kare24=new Map(),url24=new Map(),KW=31,KH=40,KX=4,KY=6
const kagit24=(w,h)=>{const [c,g]=sheet16(w,h);return [c,g]}
const onalti24=(d,i)=>'rgb('+d[i]+','+d[i+1]+','+d[i+2]+')'
// Figürü çözer: her görünüş için kafa ve gövde katmanı, kol ve ayakkabı renkleri.
function coz24(anahtar,o={}){
 const k=anahtar+'|'+(+!!o.blink)+(+!!o.talk);if(govde24.has(k))return govde24.get(k)
 let W,H,src,ten,sac,kol,ayak,don,yuz,boyun,sag=0,uzun=false
 if(anahtar.startsWith('data:image/svg')){
  const r=[...decodeURIComponent(anahtar).matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)].map(m=>[+m[1],+m[2],+m[3],+m[4],m[5]])
  ;[W,H]=[23,33];const [c,g]=kagit24(W,H)
  ten=r.find(a=>a[0]===6&&a[1]===9&&a[2]===11)?.[4]||'#bb734e';sac=r.find(a=>a[0]===4&&a[1]===6&&a[2]===14&&a[3]===12)?.[4]||'#4c2842';kol=r[5]?.[4]||'#497ee1';ayak='#fff3da'
  r.forEach(([x,y,w,h,col],n)=>{
   if(n<4||n>7&&n<14)return
   const goz=y===12&&w<=2&&(x===8||x===14),agiz=x===11&&y===16&&w===2
   if(goz&&o.blink){g.fillStyle=h===2?'#93b7c6':ten;g.fillRect(x,y,w,h);g.fillStyle='#251c37';g.fillRect(x-(h===2?1:0),y+2,h===2?3:2,1);return}
   g.fillStyle=agiz&&o.talk?'#6d2138':col;g.fillRect(x,y,w,agiz&&o.talk?2:h)
  })
  src=c;yuz=[6,9,16,17];boyun=19;don='#35305a'
 }else{ // oyuncu: hazır görsel
  const im=o.im;if(!im?.naturalWidth)return null
  ;[W,H]=[23,33];const [c,g]=kagit24(W,H);g.drawImage(im,-2,0,26,34)
  const d=g.getImageData(0,0,W,H).data,al=(x,y)=>onalti24(d,(y*W+x)*4),dolu=(x,y)=>d[(y*W+x)*4+3]>0
  uzun=d[(20*W+3)*4]>d[(23*W+3)*4]+40||anahtar[0]==='f';ten=al(11,13);sac=al(6,7);kol=al(3,uzun?23:21);ayak=al(7,29);don='#35305a'
  const etek=al(6,24);g.clearRect(0,28,W,5);const ust=uzun?22:20;g.clearRect(0,ust,5,8);g.clearRect(17,ust,6,8)
  if(o.blink){g.fillStyle=ten;g.fillRect(7,12,3,4);g.fillRect(13,12,3,4);g.fillStyle='#251c37';g.fillRect(7,15,2,1);g.fillRect(13,15,2,1)}
  if(o.talk){g.fillStyle='#6d2138';g.fillRect(10,16,2,2)}
  src=c;yuz=[5,10,16,18];boyun=19;sag=etek
 }
 const g0=src.getContext('2d'),parca=(y0,y1,f)=>{const [c,g]=kagit24(W,H);g.drawImage(src,0,y0,W,y1-y0,0,y0,W,y1-y0);f?.(g);return c}
 const kafaAlt=g=>{if(uzun){g.drawImage(src,0,19,5,3,0,19,5,3);g.drawImage(src,17,19,6,3,17,19,6,3)}}
 const [a,b,c,d]=yuz,koyu='#00000026'
 const on=parca(0,boyun,kafaAlt)
 const yan=parca(0,boyun,g=>{kafaAlt(g);const w=c-a+1,h=d-b+1;g.clearRect(a,b,w,h);g.fillStyle=sac;g.fillRect(a,b,4,h);g.drawImage(src,a,b,w-2,h,a+2,b,w-2,h);g.fillStyle=sac;g.fillRect(a,b,3,h);g.fillStyle=koyu;g.fillRect(a+2,b+1,1,h-1)})
 const arka=parca(0,boyun,g=>{kafaAlt(g);g.fillStyle=sac;g.fillRect(a,b,c-a+1,d-b+1);g.fillStyle=koyu;for(let k=a+1;k<c;k+=3)g.fillRect(k,b+(k%2),1,d-b-1);g.fillStyle='#ffffff24';g.fillRect(a+2,b-1,5,1)})
 const gOn=parca(boyun-1,28),gArka=parca(boyun,28,g=>{const col=sag||kol;g.fillStyle=col;g.fillRect(sag?6:5,boyun+(sag?2:0),sag?10:12,sag?5:7);g.fillStyle=koyu;g.fillRect(11,boyun+2,1,6)})
 const gYan=(()=>{const [cc,g]=kagit24(W,H);let x=6;for(let q=4;q<=17;q++)if(![7,9,12,14].includes(q))g.drawImage(src,q,boyun-1,1,28-boyun+1,x++,boyun-1,1,28-boyun+1);return cc})()
 const s={kafa:[on,yan,arka],gov:[gOn,gYan,gArka],ten,sac,kol,ayak,don};govde24.set(k,s);return s
}
// yon: 0 ön, 1 yan (sağa), 2 arka · ph: 0–7 veya -1 (duruyor)
// el: '', 'dusun', 'kaldir', 'isaret', 'sevin', 'kasi', 'tut' · hx,hy: baş hareketi
function ciz24(anahtar,yon,ph,o={}){
 const el=o.el||'',hx=o.hx||0,hy=o.hy||0,key=[anahtar.length>90?kisa24(anahtar):anahtar,yon,ph,el,hx,hy,+!!o.blink,+!!o.talk].join()
 if(kare24.has(key))return kare24.get(key)
 const s=coz24(anahtar,o);if(!s)return null
 const [c,g]=kagit24(KW,KH),I='#251c37',b=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(KX+Math.round(x),KY+Math.round(y),w,h)}
 const yur=ph>=0,a=ph*Math.PI/4,sn=yur?Math.sin(a):0,cs=yur?Math.cos(a):0,bob=yur?Math.round(Math.abs(cs)*1.4):0,kafaBob=yur?Math.round(Math.abs(Math.cos(a-.7))*1.4):0,koyu='#1b1830'
 const kolCiz=(x,y,q,uz,arka)=>{ // omuzdan sarkan kol: q ileri-geri
  const n=8,X=r=>x+q*uz*(r/n)**1.25,Y=r=>y+r-Math.abs(q)*r*.22
  for(let r=0;r<=n;r++)b(X(r)-1,Y(r),5,2,I)
  for(let r=1;r<n;r++)b(X(r),Y(r),3,1,r>5?s.ten:s.kol);if(arka)for(let r=1;r<n;r++)b(X(r),Y(r),3,1,'#1b183044')
 }
 if(yon===1){
  const bacak=(q,ileri,uzak)=>{
   const kal=yur?Math.max(0,ileri)*3:0,fx=11+q*5,y0=26-bob,y1=30-kal
   for(let y=y0;y<=y1;y++){const u=(y-y0)/(y1-y0||1),x=11+(fx-11)*u+Math.sin(u*Math.PI)*kal*.9;b(x-2,y,5,1,I);b(x-1,y,3,1,uzak?koyu:s.don)}
   b(fx-2,y1-1,6,3,I);b(fx-1,y1-1,4,2,s.ayak);if(uzak)b(fx-1,y1-1,4,2,'#1b183055')
  }
  bacak(-sn,-cs,true);if(!el)kolCiz(9.5,19-bob,yur?sn*.9:.12,5.5,true)
  bacak(sn,cs,false)
  g.drawImage(s.gov[1],KX,KY-bob)
  if(!el)kolCiz(9.5,19-bob,yur?-sn:-.05,5.5,false)
  g.drawImage(s.kafa[1],KX+hx+(yur?1:0),KY-kafaBob+hy)
  if(el==='isaret'||el==='tut'){const y=el==='tut'?22:20;b(10,y,13,5,I);b(11,y+1,8,3,s.kol);b(19,y+1,3,3,s.ten)}
  if(el==='kaldir'||el==='sevin'){b(17,9,5,14,I);b(12,19,8,5,I);b(13,20,5,3,s.kol);b(18,13,3,9,s.kol);b(18,10,3,3,s.ten)}
  if(el==='dusun'){b(10,21,9,5,I);b(16,17,5,8,I);b(11,22,6,3,s.kol);b(17,20,3,4,s.kol);b(17,18,3,2,s.ten)}
  if(el==='kasi'){b(5,5,5,17,I);b(6,9,3,12,s.kol);b(6,6,3,3,s.ten)}
 }else{
  const arka=yon===2,sal=Math.round(sn*.8)
  const bacak=(x,q)=>{const kal=Math.round(Math.max(0,q)*3),y0=26-bob,y1=31-kal;b(x,y0,6,y1-y0+1,I);b(x+1,y0,4,y1-y0-2,s.don);b(x+1,y1-(arka&&kal?1:2),4,arka&&kal?1:2,arka&&kal?'#6b5a52':s.ayak);if(!arka&&kal)b(x+1,y1-2,4,1,'#ffffff55')}
  bacak(4.4+(yur?.6:0),sn);bacak(12-(yur?.6:0),-sn)
  const kol=(x,q,sagda)=>{const u=Math.round(Math.max(0,q)*2),d=Math.round(Math.max(0,-q)),ic=q>.3?(sagda?-1:1):0,X=x+ic+sal,Y=19-bob-u+d;b(X,Y,4,8,I);b(X+1,Y+1,2,4,s.kol);b(X+1,Y+5,2,2,s.ten)}
  if(arka){if(!el||el!=='sevin'){kol(1.6,sn,false);if(el!=='kaldir'&&el!=='isaret')kol(17,-sn,true)}}
  g.drawImage(s.gov[yon],KX+sal,KY-bob)
  if(!arka){if(el!=='sevin')kol(1.6,-sn,false);if(!el||el==='tut')kol(17,sn,true)}
  if(el==='sevin')for(const x of [0,18]){b(x,9,4,12,I);b(x+1,12,2,8,s.kol);b(x+1,10,2,3,s.ten)}
  if(el==='kaldir'){b(18,8,4,13,I);b(19,12,2,8,s.kol);b(18.6,8,3,4,s.ten)}
  if(el==='isaret'){b(16,19,10,5,I);b(17,20,6,3,s.kol);b(23,20,2,3,s.ten);if(!arka)b(25,20,2,1,s.ten)}
  g.drawImage(s.kafa[yon],KX+hx+sal,KY-kafaBob+hy)
  if(el==='dusun'){b(12,17+hy,8,4,I);b(16,20,5,5,I);b(13,18+hy,3,2,s.ten);b(16,18+hy,3,3,s.kol);b(17,20,3,4,s.kol)}
  if(el==='kasi'){b(17,4,5,16,I);b(18,8,3,11,s.kol);b(16,3,4,4,I);b(17,4,3,2,s.ten)}
 }
 kare24.set(key,c);return c
}
const kisalar24=new Map(),kisa24=s=>{if(!kisalar24.has(s))kisalar24.set(s,'k'+kisalar24.size);return kisalar24.get(s)}
const kaynak24=id=>{let s=kaynak24[id];if(!s)s=kaynak24[id]=face11(id).match(/src="([^"]+)"/)[1];return s}
// Seçili oyuncunun görseli. Resim çözülene kadar null döner, çağıran eski kareye düşer.
const oy24=new Map()
function oyuncu24(tint=outfit63.tint){
 const src=look63(manager,0,tint),key=(body65?'p':'f')+manager+'_'+tint
 if(!src)return null
 let o=oy24.get(key);if(!o||o.src!==src){o={src,key,im:new Image()};o.im.src=src;oy24.set(key,o)}
 return o.im.naturalWidth?o:null
}
const faz24=(yol,s=1)=>((Math.floor(yol/(3.1*s))%8)+8)%8
const son24=new Map()
function yon24(who,x,y,o){
 if(o.yon!=null)return o.yon
 if(who>4)return o.way?1:0
 const p=son24.get(who)||{x,y,d:0};if(!o.way){p.x=x;p.y=y;p.d=0;son24.set(who,p);return 0}
 const dx=x-p.x,dy=y-p.y;if(Math.hypot(dx,dy)>.9){if(Math.hypot(dx,dy)<30)p.d=Math.abs(dx)>=Math.abs(dy)*.8?1:dy<0?2:0;p.x=x;p.y=y}else if(!p.way)p.d=1
 p.way=1;son24.set(who,p);return p.d
}
function golgesi24(g,s,ph){const w=ph>=0?9-Math.abs(Math.sin(ph*Math.PI/4)):9;g.fillStyle='#1928423d';g.fillRect(-w*s,-1.6*s,2*w*s,3*s);g.fillRect(-(w-2)*s,-2.4*s,2*(w-2)*s,4.6*s)}
kisi17=function(g,who,x,y,t,o={}){
 const s=o.s||1,calm=t==null,q=calm?0:t+(who+3)*1.7,yur=!!o.way&&!calm,d=yon24(who,x,y,o),ph=yur?faz24(o.way,s):-1
 const nefes=calm||yur?0:(Math.sin(q*1.9)+1)*.35,blink=!calm&&q%3.7<.14,talk=!!o.talk&&!calm&&Math.sin(t*13)+Math.sin(t*7.3)>-.2
 let el=o.el||'';if(!el&&o.hand&&(calm||Math.sin(t*1.5)>-.35))el='kaldir';if(yur)el=''
 g.save();g.translate(x,y);golgesi24(g,s,ph);g.scale(o.left?-s:s,s)
 let im,oy=null
 if(who===-1){oy=oyuncu24();im=oy&&ciz24(oy.key,d,ph,{im:oy.im,el,hx:o.hx,hy:o.hy,blink,talk})}
 else im=ciz24(kaynak24(who>=100?who-100:ekip17[who]),d,ph,{el,hx:o.hx??(o.look&&!yur&&!d?0:0),hy:o.hy,blink,talk})
 if(im){const X=-KX-11,Y=-KY-32;if(nefes){g.drawImage(im,0,0,KW,KY+25,X,Y-nefes,KW,KY+25+nefes);g.drawImage(im,0,KY+25,KW,9,X,-7,KW,9)}else g.drawImage(im,X,Y)}
 if(oy&&oyuncu17.mask?.naturalWidth){g.save();if(d===2){g.beginPath();g.rect(-13,-41,26,16);g.clip()}g.drawImage(oyuncu17.mask,-13+(d===1?2:0)+(o.hx||0),-41-nefes+(o.hy||0),26,42);g.restore()}
 if(o.crate){g.translate(-8.5,-18);crate16(g,0,0);g.translate(8.5,18)}
 if(d!==2){
  if(o.note){const w=calm?0:Math.sin(t*9);box16(g,2,-15,11,9,C16.ink);g.fillStyle='#b95a4a';g.fillRect(3,-14,9,7);g.fillStyle='#fffbe7';g.fillRect(4,-14,7,6);g.fillStyle='#54618d';for(let k=0;k<3;k++)g.fillRect(5,-13+k*2,3+k%2*2,.8);g.fillStyle=C16.gold;g.fillRect(9+w,-17,1.4,5)}
  if(o.phone){g.fillStyle=C16.ink;g.fillRect(8,-23,4,8);g.fillStyle='#70ffe0';g.fillRect(9,-22,2,5)}
  if(o.paper){g.fillStyle=C16.ink;g.fillRect(3,-14,8,7);g.fillStyle='#fffbe7';g.fillRect(4,-13,6,5)}
 }
 g.restore()
}
figure16=function(g,id,x,y,o={}){
 const ph=o.way?faz24(o.way,.74):-1,im=ciz24(kaynak24(id),o.yon??(o.way?1:0),ph,{el:o.el});if(!im)return
 g.save();g.translate(Math.round(x*2)/2,Math.round((y-(o.up||0))*2)/2);golgesi24(g,.74,ph);g.scale(o.left?-.74:.74,.74);g.drawImage(im,-KX-11,-KY-32);g.restore()
 if(o.crate)crate16(g,x-8,y-17)
}
// ---------- Şehirde yürüyenler (DOM) ----------
function adres24(key,kes,uret){if(!url24.has(key)){const im=uret();if(!im)return null;const [c,g]=kagit24(kes[2],kes[3]);kes[4]?.(g);g.drawImage(im,-kes[0],-kes[1]);url24.set(key,c.toDataURL())}return url24.get(key)}
function adim24(a,img){
 a.src24??=img.src
 const dx=a.x-(a.px16??a.x),dy=a.y-(a.py16??a.y),go=Math.hypot(dx,dy);a.px16=a.x;a.py16=a.y
 if(go>.02){a.way16=(a.way16||0)+Math.min(go,4);a.dur24=0;a.vx24=(a.vx24||0)*.8+dx;a.vy24=(a.vy24||0)*.8+dy;a.yon24=Math.abs(a.vx24)>=Math.abs(a.vy24)*.75?1:a.vy24<0?2:0}
 else if((a.dur24=(a.dur24||0)+1)>3){a.way16=0;a.yon24=0}
 const ph=a.way16?faz24(a.way16,.74):-1,y=a.yon24||0,f=y*10+ph;if(f===a.f16)return
 const u=adres24(kisa24(a.src24)+f,[KX,KY,23,32],()=>ciz24(a.src24,y,ph));if(u){a.f16=f;img.src=u}
}
const yuvarla24=roll11
roll11=function(m,dx,dy){yuvarla24(m,dx,dy);m.yon24=dx?1:dy<0?2:0}
let yol24top=0
const poz24=pose63
pose63=function(j){
 const m=motion63,tint=m.shop?.tryOn>=0?m.shop.tryOn:outfit63.tint,o=oyuncu24(tint)
 if(!o)return poz24(j)
 outfit11(m);if(!j)m.el.classList.remove('stride11','dash11')
 const [x,y]=m.xy,p=m.on24||[x,y],go=Math.hypot(x-p[0],(y-p[1])*(m.inside?.7:1))*(m.inside?2.1:1);m.on24=[x,y]
 if(j)yol24top+=Math.min(go,9)
 const yon=j?m.yon24||0:0,ph=j&&go>.01&&!reduced()?faz24(yol24top,.95):-1,key=o.key+'|'+yon+ph
 m.step=j;m.prevFace=m.face
 if(m.kare24!==key){const u=adres24('oy'+key,[KX-2,KY,26,34,g=>{g.fillStyle='#19284259';g.fillRect(3,30,20,3);g.fillRect(5,29,16,4)}],()=>ciz24(o.key,yon,ph,{im:o.im}));if(!u)return poz24(j);m.kare24=key;m.sprite.src=u}
 m.el.dataset.yon24=yon;m.sprite.style.transform='scaleX('+(yon===1?m.face:1)+')'
}
// ---------- Açılış: iki durak arasında gerçek sokaktan yürüyüş ----------
const zemin24=new Map()
function yolBul24(p,a,b){ // yollar ucuz, çimen pahalı; duvardan geçmez
 const key=a+'>'+b;if(zemin24.has(key))return zemin24.get(key)
 const G6=6,N=108,M=64,d=(p.map.px24??=p.map.getContext('2d').getImageData(0,0,650,390).data),acik=(x,y)=>clear63(x-64,y-38,false)
 const yolMu=(x,y)=>{const i=(Math.round(y)*650+Math.round(x))*4;return d[i]>225&&d[i+1]>185&&d[i+2]<205&&d[i]-d[i+2]>60}
 const yakin=([x,y])=>{let en=null,u=1e9;for(let j=1;j<M;j++)for(let i=1;i<N;i++){const q=Math.hypot(i*G6-x,j*G6-y);if(q<u&&acik(i*G6,j*G6)){u=q;en=[i,j]}}return en}
 const s=yakin(a),h=yakin(b),id=(i,j)=>j*N+i,uz=new Float64Array(N*M).fill(1e9),once=new Int32Array(N*M).fill(-1),kap=[[0,...s]];uz[id(...s)]=0
 while(kap.length){let m=0;for(let k=1;k<kap.length;k++)if(kap[k][0]<kap[m][0])m=k;const [c,i,j]=kap[m];kap[m]=kap.at(-1);kap.pop();if(i===h[0]&&j===h[1])break;if(c>uz[id(i,j)])continue
  for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=i+u,y=j+v;if(x<1||y<1||x>=N||y>=M||!acik(x*G6,y*G6)||!acik((i+u/2)*G6,(j+v/2)*G6))continue;const n=c+Math.hypot(u,v)*(yolMu(x*G6,y*G6)?1:2.6);if(n<uz[id(x,y)]){uz[id(x,y)]=n;once[id(x,y)]=id(i,j);kap.push([n,x,y])}}}
 let r=[],k=id(...h);while(k>=0){r.unshift([k%N*G6,Math.floor(k/N)*G6]);k=once[k]}
 for(let n=0;n<5;n++)r=r.map((q,i)=>!i||i===r.length-1?q:[(r[i-1][0]+q[0]*2+r[i+1][0])/4,(r[i-1][1]+q[1]*2+r[i+1][1])/4])
 const L=[0];for(let i=1;i<r.length;i++)L.push(L[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]))
 const yol={r,L,boy:L.at(-1),at(u){u=Math.max(0,Math.min(this.boy,u));let i=1;while(i<L.length-1&&L[i]<u)i++;const q=(u-L[i-1])/(L[i]-L[i-1]||1);return [r[i-1][0]+(r[i][0]-r[i-1][0])*q,r[i-1][1]+(r[i][1]-r[i-1][1])*q]}}
 zemin24.set(key,yol);return yol
}
// Önde kalan evler: kişi evin arkasından geçerken çatı onu örter.
const kesik24=new Map()
function evler24(p){ // [x,y,w,h,taban] listesi, açılış haritasından bir kez alınır
 if(p.evler)return p.evler
 worldPic16(0);const gecici=tall16.slice();return p.evler=gecici
}
function onKesik24(p,r){
 const key=r.join();if(kesik24.has(key))return kesik24.get(key)
 const [x,y,w,h]=r,[c,g]=sheet16(w,h);g.drawImage(p.map,x,y,w,h,0,0,w,h)
 const im=g.getImageData(0,0,w,h),d=im.data,soil=new Set(['#86cf57','#94d659','#66b94b','#52984d','#f9dc87','#ffbe66','#efc781','#ffdf9c','#d9b178','#b6dc62','#63b34b','#55ac4e','#c0e867','#ffdd8e','#459768',...SEA16].map(v=>parseInt(v.slice(1),16)))
 const todo=[];for(let k=0;k<w;k++)todo.push(k,(h-1)*w+k);for(let k=0;k<h;k++)todo.push(k*w,k*w+w-1)
 while(todo.length){const k=todo.pop();if(k<0||k>=w*h||!d[k*4+3]||!soil.has(d[k*4]*65536+d[k*4+1]*256+d[k*4+2]))continue;d[k*4+3]=0;if(k%w)todo.push(k-1);if(k%w<w-1)todo.push(k+1);todo.push(k-w,k+w)}
 g.putImageData(im,0,0);kesik24.set(key,c);return c
}
function onde24(g,p,kisiler){ // kisiler: [x,y]
 const ok=new Set();for(const r of evler24(p))for(const [x,y] of kisiler)if(y<r[4]-2&&y>r[1]&&x>r[0]-10&&x<r[0]+r[2]+10){ok.add(r);break}
 for(const r of [...ok].sort((a,b)=>a[4]-b[4]))g.drawImage(onKesik24(p,r),r[0],r[1])
}
halk17=function(g,t,liste){
 const yer=[]
 for(const [id,x,y,v,d] of liste){const n=t==null?20:(t*Math.abs(v)*1.6+id*13)%(2*d+36),dur=n>=d&&n<d+18||n>=2*d+18,f=n<d?n:n<d+18?d:n<2*d+18?2*d+18-n:0,sol=(n<d+18)!==(v>0),X=x+f*Math.sign(v);yer.push([X,y]);kisi17(g,100+id,X,y,t,{s:H17,way:t==null||dur?0:f+1,yon:dur||t==null?0:1,left:!dur&&sol,el:dur&&id%3===0?'kaldir':''})}
 if(per17?.map)onde24(g,per17,yer)
}
function toz24(g,x,y,f){if(f<=0||f>=1)return;g.globalAlpha=.5*(1-f);for(const k of [-1,1])box16(g,x+k*(2+f*4),y-1-f*3,2+f*1.5,2,'#fff3d0');g.globalAlpha=1}
// İki kişi yol üstünde: hızlanır, yürür, yavaşlar. Adım karesi gerçek yola bağlı.
function cift24(g,yol,u,t,ara=23){
 const kim=[[0,u],[-1,u-ara]].map(([who,v])=>{const a=yol.at(v-2.5),b=yol.at(v+2.5),c=yol.at(v),dx=b[0]-a[0],dy=b[1]-a[1];return {who,v,c,yon:Math.abs(dx)>=Math.abs(dy)*.85?1:dy<0?2:0,left:dx<0}})
 for(const k of kim.sort((a,b)=>a.c[1]-b.c[1]))birey24(g,k,t)
}
function birey24(g,k,t){
 const yur=k.git!==false&&t!=null;if(yur){const w=(k.v/9.2)%1;toz24(g,k.c[0]-(k.yon===1?(k.left?-5:5):0),k.c[1],w)}
 kisi17(g,k.who,k.c[0],k.c[1],t,{s:H17,way:yur?k.v+400:0,yon:yur?k.yon:0,left:k.yon===1&&k.left,...k.o})
}
yol17=function(i){
 const p=perde17();p.adim=null;p.oda=null;p.dur=false
 clearInterval(yaz17);p.konus=false;p.kutu.hidden=true;p.kutu.innerHTML='';karart17(p,0);ustBilgi17(i)
 const var_=()=>{p.adim=null;p.tik=null;p.yazi.innerHTML='';durak17(i)}
 p.yazi.className='yazi17 yol17';p.yazi.innerHTML='<p>Sıradaki durak</p>'+btn(places14[i]+' →','ask(false,'+stops14[i]+')','gold69');p.tik=var_
 const HIZ=62,EN=225;let yol=null,t0=null,bas=0,sure=1,cam=null
 const kur=()=>{if(yol||!p.map)return !!yol;yol=yolBul24(p,i?kapi17[i-1]:[320,352],kapi17[i]);bas=Math.max(24,yol.boy-EN);sure=(yol.boy-bas)/HIZ+.45;t0=p.t;return true}
 p.sc=(g,w,h,t)=>{
  if(!kur())return
  const T=t==null?1e3:t-t0,yr=Math.min(T,.45),u=T<.45?bas+HIZ*yr*yr/.9:Math.min(yol.boy,bas+HIZ*(T-.225)),vardi=u>=yol.boy-.01
  const c=yol.at(u-8),q=yol.at(u+20);const hedef=[(c[0]*2+q[0])/3,(c[1]*2+q[1])/3-10]
  cam=cam&&t!=null?[cam[0]+(hedef[0]-cam[0])*.07,cam[1]+(hedef[1]-cam[1])*.07]:hedef
  harita17(g,w,h,p,cam[0],cam[1],165,t);halk17(g,t,sokak17)
  if(!vardi&&t!=null){cift24(g,yol,u,t);onde24(g,p,[yol.at(u),yol.at(u-23)]);return}
  const a=yol.at(yol.boy),b=yol.at(yol.boy-23),sol=b[0]<a[0]
  const kim=[{who:0,c:a,git:false,o:{left:sol,el:t==null||Math.sin(t*7)>-.3?'kaldir':''}},{who:-1,c:b,v:yol.boy-23,git:false,o:{left:!sol}}]
  for(const k of kim.sort((x,y)=>x.c[1]-y.c[1]))birey24(g,k,t)
  onde24(g,p,[a,b])
 }
 if(!reduced())p.adim=()=>{if(t0==null)return;const T=p.t-t0;karart17(p,Math.max((T-sure-.55)/.3,1-T/.3));if(T>sure+.9)var_()}
 else p.yazi.querySelector('button').focus({preventScroll:true})
 p.calm()
}
