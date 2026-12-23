// ---------- İnsanlar ve hayvanlar: mevcut routes71 / live71 döngüsünün üstüne ----------
const first16=routes71.length
routes71.push(
 [[285,524],[400,524]],[[311,524],[426,524]],   // 0-1 fotoğrafçı ve arkadaşı
 [[345,512],[262,512]],[[262,440],[256,372]],   // 2-3 sandık ekibi
 [[300,452],[372,453]],[[283,452],[389,453]],   // 4-5 vitrine bakan iki arkadaş
 [[256,120],[256,205]],                         // 6 haritalı turist
 [[386,612],[386,612]],                         // 7 balıkçı
 [[822,88],[822,164]],[[844,88],[842,166]]      // 8-9 kablo ekibi
)
const cast16=[0,8,8,13,4,16,2,14,8,1].map((v,k)=>k===1?22:k===4?25:k===5?30:v) // görünüş; roster11 kimlikleri
const walkersOld16=walkers71
walkers71=function(){
 let k=0
 return walkersOld16().replace(/<div class="stray71 folk71".*?<\/div>/g,s=>s).replace(/(<div class="stray71 (?:cat71|folk71)")([^>]*>)(.*?)(<\/div>)/g,(all,a,b,c,d)=>{
  const n=k++-first16;return n<0?all:a.replace('folk71','folk71 team16')+b+face11(cast16[n])+'<i class="hold16"></i>'+d})
}
// Üç karelik yürüyüş: duruş, sol adım, sağ adım. Kare zamana değil gidilen yola bağlı, ayak kaymaz.
const steps16=new Map()
function steps16of(src){
 if(steps16.has(src))return steps16.get(src)
 const rects=[...decodeURIComponent(src).matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)].map(m=>[+m[1],+m[2],+m[3],+m[4],m[5]])
 const out=[0,1,2].map(f=>{const [c,g]=sheet16(23,32);rects.forEach(([x,y,w,h,col],k)=>{const leg=k<4?(k%2?2:1):0;g.fillStyle=col;g.fillRect(x,y-(leg&&leg===f?3:0),w,h)});return c.toDataURL()})
 steps16.set(src,out);return out
}
const near16=(m,x,y,r)=>Math.hypot(m.xy[0]-x,m.xy[1]-y)<r
function hold16(a,k){const el=a.hand16??=a.el.querySelector('.hold16');if(a.has16===k)return;a.has16=k;el.className='hold16'+(k?' '+k+'16':'');if(k==='crate')el.style.backgroundImage='url('+cratePic16()+')';else el.style.backgroundImage=''}
function face16(a,x){a.el.style.setProperty('--turn',x>=a.x?1:-1)}
// Yürü, hedefe yaklaşınca yavaşla. Vardıysa true döner.
function walk16(a,x,y,dt,v=22){
 const dx=x-a.x,dy=y-a.y,r=Math.hypot(dx,dy);if(r<.8)return true
 const s=Math.min(1,dt*v*Math.min(1,.35+r/16)/r);a.x+=dx*s;a.y+=dy*s;if(Math.abs(dx)>1)face16(a,x);return false
}
const next16=(s,n)=>{s.k=n;s.t=0}
const teams16={
 photo(s,[p,q],m,dt){
  const spots=[[285,524],[360,468],[430,524],[150,500]],[x,y]=spots[s.n%4]
  if(s.k===0){const a=walk16(p,x,y,dt),b=walk16(q,x+24,y,dt,24);if(a&&b)next16(s,1)}
  else{
   face16(p,q.x);face16(q,p.x);q.el.classList.toggle('pose16',s.k===1&&s.t>.8);p.el.classList.toggle('aim16',s.k===1)
   if(s.k===1&&m.xy[0]>p.x-4&&m.xy[0]<q.x+4&&Math.abs(m.xy[1]-y)<12)s.t=Math.min(s.t,1) // araya giren oyuncuyu bekler
   if(s.t>(s.k===1?4.2:1.4)){if(s.k===1)next16(s,2);else{p.el.classList.remove('aim16');q.el.classList.remove('pose16');s.n++;next16(s,0)}}
  }
 },
 crate(s,[p,q],m,dt){
  const i=day16(),R=i<2?{from:[327,508],mid:[262,508],end:[256,372],via:[256,470]}:{from:[828,92],mid:[828,150],end:[846,176],via:[838,164]}
  if(!s.set){s.set=1;[p.x,p.y]=R.from;q.x=R.mid[0]+(i<2?-15:15);q.y=R.mid[1]}
  const side=i<2?-15:15
  if(i===5){if(s.k===0){if(walk16(p,...R.from,dt)&walk16(q,...R.mid,dt)&&s.t>8)next16(s,1)}else if(walk16(p,...R.mid,dt)&walk16(q,...R.end,dt)&&s.t>8)next16(s,0);return}
  if(s.k===0){hold16(q,'');const a=walk16(p,...R.from,dt),b=walk16(q,R.mid[0]+side,R.mid[1],dt);if(a&&b&&s.t>2){hold16(p,'crate');next16(s,1)}}
  else if(s.k===1){if(walk16(p,...R.mid,dt,16)){face16(p,q.x);face16(q,p.x);if(s.t>s.w)next16(s,2);else s.w??=0}}
  else if(s.k===2){if(s.t>.9){hold16(p,'');hold16(q,'crate');next16(s,3)}}
  else if(s.k===3){walk16(p,...R.from,dt);if(walk16(q,...R.via,dt,16))next16(s,4)}
  else if(s.k===4){walk16(p,...R.from,dt);if(walk16(q,...R.end,dt,16))next16(s,5)}
  else if(s.k===5){if(s.t>1.2)hold16(q,'');if(s.t>2.4)next16(s,6)}
  else if(walk16(q,...R.via,dt))next16(s,0)
 },
 shop(s,[p,q],m,dt){
  const stops=[[372,453],[418,453],[300,454],[330,453]],[x,y]=stops[s.n%4]
  if(s.k===0){const a=walk16(p,x,y,dt,19),b=walk16(q,x+18,y+1,dt,20);if(a&&b)next16(s,1)}
  else{if(s.t<2.6){face16(p,x-9);face16(q,x-9)}else{face16(p,q.x);face16(q,p.x)}p.el.classList.toggle('nod16',s.t>2.6&&s.t<4.6);if(s.t>5.5+s.n%3){s.n++;p.el.classList.remove('nod16');next16(s,0)}}
 },
 map(s,[p],m,dt){
  const stops=[[256,124],[256,158],[312,157],[256,158],[256,205],[256,158],[205,157],[256,158]],[x,y]=stops[s.n%8]
  if(s.k===0){if(walk16(p,x,y,dt,18)){if(s.n%2)s.n++;else next16(s,1)}}
  else{hold16(p,s.t>.6&&s.t<5?'map':'');if(s.t>2)face16(p,256+(s.t>3.4?40:-40));if(s.t>6){s.n++;next16(s,0)}}
 },
 fish(s,[p],m,dt){p.x=386;p.y=611;face16(p,400)},
 cable(s,[p,q],m,dt){
  const i=day16(),ends=[[[824,84],[846,86]],[[822,158],[844,164]],[[834,176],[842,200]]][s.n%3]
  if(s.k===0){const a=walk16(p,...ends[0],dt,15),b=walk16(q,...ends[1],dt,17);if(a&&b)next16(s,1)}
  else{face16(p,q.x);face16(q,p.x);q.el.classList.toggle('kneel16',s.t>.6&&s.t<3.4);if(s.t>4.4){s.n++;next16(s,0)}}
  s.on=i>=3
 }
}
const plan16=[['photo',[0,1]],['crate',[2,3]],['shop',[4,5]],['map',[6]],['fish',[7]],['cable',[8,9]]]
// Kediler: kısa koşu, pati temizleme, esneme, güneşte uyku. Yol, mevcut rotanın kendisi.
function cat16(a,ms){
 if(a.wait>0){
  if(!a.rest16){a.turn16=(a.turn16||a.j)+1;a.rest16=['wash16','stretch16','nap16','wash16'][a.turn16%4];a.wait+=[1.6,.9,6,2.2][a.turn16%4];a.el.classList.add(a.rest16)}
 }else if(a.rest16){a.el.classList.remove(a.rest16);a.rest16='';a.base16??=a.speed;a.speed=a.base16*(a.turn16%3===1?2.3:1)}
}
const routineOld16=routine11
routine11=function(a,h,dt,ms){
 const m=motion63
 if(a.j>=first16){
  if(!m.teams16){const all=m.crew16??=[];if(!all.includes(a))all.push(a);return true}
  return true
 }
 if(!(m.crew16??=[]).includes(a))m.crew16.push(a)
 if(a.cat){cat16(a,ms);return false}
 return routineOld16(a,h,dt,ms)
}
const avoidOld16=avoid11
let last16=0
avoid11=function(actors,m){
 const ms=performance.now(),dt=Math.min(.06,(ms-last16)/1000);last16=ms
 m.crew16=actors
 m.teams16??=plan16.map(([k,ids])=>({run:teams16[k],who:ids.map(n=>actors[first16+n]),s:{k:0,t:0,n:0}}))
 for(const q of m.teams16)if(q.who.every(Boolean)){q.s.t+=dt;q.run(q.s,q.who,m,dt)}
 // Ekiplerin duruş noktaları elle seçildi; yalnızca oyuncuya yer açarlar.
 avoidOld16(actors.filter(a=>a.j<first16),m)
 for(const a of actors){
  if(a.j>=first16){
   let x=a.x,y=a.y;const dx=x-m.xy[0],dy=y-m.xy[1],r=Math.hypot(dx,dy)
   if(r<14&&a.j!==first16+7){x+=dx/(r||1)*(14-r);y+=(r?dy/r:1)*(14-r)*.6}
   a.el.style.left=(x+64)/6.4+'%';a.el.style.top=(y+38)/3.84+'%'
  }
  // Ayak hizası: oyuncunun hemen önündeki figür önde çizilir. Gece rengi altında sıra değişmez.
  const near=Math.abs(a.x-m.xy[0])<16&&a.y>m.xy[1]+1&&a.y-m.xy[1]<26&&hour9()<17,z=near?'7':'2';if(a.z16!==z)a.el.style.zIndex=a.z16=z
  if(a.cat)continue
  const img=a.img16??=a.el.querySelector('img');a.set16??=steps16of(img.src)
  const go=Math.hypot(a.x-(a.px16??a.x),a.y-(a.py16??a.y));a.px16=a.x;a.py16=a.y
  a.way16=go>.02?(a.way16||0)+go:0
  const f=a.way16?1+Math.floor(a.way16/4.2)%2:0
  if(f!==a.f16){a.f16=f;img.src=a.set16[f]}
 }
 // Oyuncu yaklaşınca tanıdık kişiler ona döner.
 if((m.look16=(m.look16||0)+dt)>.2){m.look16=0
  m.known16??=[...document.querySelectorAll('.duru62,#can11,.visitor11,.npc71,.guide72')].map(el=>[el,el.querySelector('img')])
  for(const [el,img] of m.known16){if(!img)continue
   const x=el.matches('.duru62')?doors62[6][0]:parseFloat(el.style.left)*6.4-64,y=el.matches('.duru62')?doors62[6][1]:parseFloat(el.style.top)*3.84-38
   const s=near16(m,x,y,36)&&m.xy[0]<x-2?'-1 1':'';if(img.style.scale!==s)img.style.scale=s}
 }
}
const bringOld16=bring71
bring71=function(m,dt,t){
 bringOld16(m,dt,t)
 if(m.pet)m.pet.classList.toggle('sniff16',!reduced()&&m.rest71>3&&m.rest71%9>3&&m.rest71%9<5.2)
}
// Olta, misina ve kablo: iki uç da mevcut figürlerin yerinden okunur.
function rigs16(g,t){
 const m=motion63;if(!m?.teams16||!m.el.isConnected)return
 const f=m.teams16[4].who[0]
 if(f&&seen16(f.x+64,f.y+38,40)){const x=f.x+70,y=f.y+26,q=t%14,r=q>10?(q-10)*4:0,bob=Math.sin(t*2)*1.4;line16(g,x,y,x+15,y-13+r*.3,'#8a4a35');line16(g,x+15,y-13+r*.3,x+20-r*.5,y+22+bob-r,'#edffff');box16(g,x+19-r*.5,y+21+bob-r,3,3,'#ff578c');if(!r){g.globalAlpha=.6;box16(g,x+15-Math.sin(t)*2,y+25,11,1,'#edffff');g.globalAlpha=1}}
 const c=m.teams16[5]
 if(c.s.on&&c.who[1]&&seen16(c.who[0].x+64,c.who[0].y+38,50)){const [a,b]=c.who;for(let k=0;k<=24;k++){const q=k/24;box16(g,a.x+64+(b.x-a.x)*q,a.y+31+(b.y-a.y)*q+Math.sin(q*Math.PI)*7,2,1,C16.ink)}}
}
// Kuyruk: sayı aynı kalır; biri fişine bakar, ayrılanlar farklı sokaklara dağılır.
queue72=function(id,n,leaving=0){
 return Array.from({length:Math.max(n,leaving)},(_,i)=>{
  const xy=id===21?[144+i*14,457+i%2*5]:[748-i%2*10,147+Math.floor(i/2)*14],out=i>=n,to=(id===21?[[9,1],[14,8],[-7,8],[18,2]]:[[-12,1],[-9,9],[-14,-7],[-8,3]])[i%4]
  return '<div class="line72 queue16 '+(out?'depart72 leave16':'')+'" aria-hidden="true" style="'+pos62(xy)+';--wait:'+(i*.34)+'s;--dest:'+(id===21?-1:1)+';--gx:'+to[0]+'cqw;--gy:'+to[1]+'cqw">'+face11(18+i+(id===21?0:8))+(!out&&i%3===1?'<i class="slip16"></i>':'')+'</div>'
 }).join('')
}
