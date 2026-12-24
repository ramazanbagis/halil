// ================= V24 · Işık =================
// Gölge katmanı resmi çarpar: renkler canlı kalır, siyahlar grileşmez. Lamba ve pencereler bu katmanı deler.
const saat24=[[6,[255,214,196]],[7.6,[255,236,214]],[9.5,[255,255,255]],[15,[255,253,244]],[16.8,[255,232,196]],[18.1,[255,200,158]],[19,[222,160,176]],[20,[136,128,206]],[21.2,[116,126,204]],[23,[104,114,196]]]
function ton24(h){let k=1;while(k<saat24.length-1&&saat24[k][0]<h)k++;const [a,A]=saat24[k-1],[b,B]=saat24[k],q=Math.max(0,Math.min(1,(h-a)/(b-a)));return A.map((v,i)=>Math.round(v+(B[i]-v)*q))}
const gece24=h=>ease16((h-17.6)/2.2)
const kat24=new Map()
const yumak24=(g,x,y,r,c,a)=>{const w=g.createRadialGradient(x,y,0,x,y,r);w.addColorStop(0,c+a+')');w.addColorStop(.45,c+a*.5+')');w.addColorStop(1,c+'0)');g.fillStyle=w;g.fillRect(x-r,y-r,2*r,2*r)}
// Işık haritası (yarım çözünürlük) ve görünen haleler. Lamba listesi değişmedikçe bir kez çizilir.
function katman24(isiklar){
 const key=isiklar.length+'|'+isiklar.map(a=>a[0]*7+a[1]).reduce((a,b)=>(a*31+b)%1e9,7);if(kat24.has(key))return kat24.get(key)
 const [d,gd]=sheet16(640,384),[u,gu]=sheet16(640,384);gd.globalCompositeOperation='lighter'
 isiklar.forEach(([x,y,lamba],k)=>{x/=2;y/=2
  if(lamba){yumak24(gd,x,y+7,34,'rgba(255,206,128,',.95);yumak24(gu,x,y,13,'rgba(255,214,120,',.5)}
  else if((k*7)%5<=2){yumak24(gd,x+1,y+2,13,'rgba(255,190,110,',.75)}
 })
 const o=[d,u];if(kat24.size>8)kat24.clear();kat24.set(key,o);return o
}
const bulutlar24=[[0,150,1.2],[430,420,.9],[820,250,1.4],[1190,560,1]]
function bulutYolu24(t){return bulutlar24.map(([x,y,s],k)=>[(x+t*(5+k%2*2))%1660-190,y+Math.sin(t*.05+k)*14,s])}
function bulutGolge24(g,t,renk,o=1){g.fillStyle=renk;for(const [x,y,s] of bulutYolu24(t))for(const [a,b,w,h] of [[-70,-6,140,22],[-48,-20,86,18],[-20,-30,46,14],[-52,14,96,12]])g.fillRect(Math.round((x+a*s)*o),Math.round((y+b*s)*o),Math.round(w*s*o),Math.round(h*s*o))}
function bulut24(g,t,v){g.save();g.globalCompositeOperation='multiply';bulutGolge24(g,t,'#d3def5');g.restore()}
function pencere24(g,isiklar,h,t){ // pencereler akşam birer birer yanar, gece tek tük söner
 for(let k=0;k<isiklar.length;k++){const [x,y,lamba]=isiklar[k];if(!seen16(x,y,10))continue
  if(lamba){if(x>298&&x<342&&y>282&&y<314)continue;const a=ease16((h-17.4-(k%7)*.12)/.5);if(a>0){g.globalAlpha=a;box16(g,x-2,y-3,5,5,'#fff3b8');box16(g,x-1,y-2,3,3,'#fffdf0');g.globalAlpha=1}continue}
  if((k*7)%5>2)continue
  const a=ease16((h-17.8-(k*13%10)*.16)/.3)*(Math.floor(t/19+k*3.7)%9===0?.15:1);if(a<=0)continue
  g.globalAlpha=a;box16(g,x-3,y-3,7,7,'#ffd873');box16(g,x-3,y-3,7,2,'#fff0b0');box16(g,x,y-3,1,7,'#a8683f');if((k*5)%11===0){const u=Math.sin(t*.35+k)*2;box16(g,x-1+u,y-1,3,5,'#7a4a55')}g.globalAlpha=1}
}
// Tek tuval üstünde kullanım: galeri, konser, gün sonu filmi
const boyaTuval24=[];function boya24(g,h,t,isiklar,[x,y,w,hh],ek=[]){
 const [c,q]=boyaTuval24[0]??=sheet16(640,384);const o=.5;q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1
 const [d,u]=katman24(isiklar),n=gece24(h);q.fillStyle='rgb('+ton24(h)+')';q.fillRect(0,0,640,384);q.globalCompositeOperation='lighter';q.globalAlpha=n;q.drawImage(d,0,0);q.globalAlpha=1
 for(const [a,b,r,k] of ek)yumak24(q,a*o,b*o,r*o,'rgba(255,214,170,',k)
 g.save();g.globalCompositeOperation='multiply';g.imageSmoothingEnabled=true;g.drawImage(c,x*o,y*o,w*o,hh*o,x,y,w,hh);g.globalCompositeOperation='lighter';g.globalAlpha=n*.8;g.drawImage(u,x*o,y*o,w*o,hh*o,x,y,w,hh);g.restore();g.imageSmoothingEnabled=false
 pencere24(g,isiklar,h,t)
}
// ---------- Şehir haritası ----------
function gokIsigi24(g,t,h){
 const n=gece24(h),gun=1-n,s=seaSpots16(day16())
 if(n>.05&&s.waves){ // ay ışığı ve fener yansıması
  for(let k=0;k<26;k++){const y=560+k*8,x=720+Math.sin(k*1.7+t*.9)*(5+k*.8);if(!seen16(x,y,24))continue;g.globalAlpha=n*(.5+.3*Math.sin(t*2+k));box16(g,x-9-k*.3,y,18+k*.6,1,'#dfe9ff');g.globalAlpha=1}
  for(const [x,y] of [[182,668],[320,668],[452,668]])for(let k=0;k<8;k++){if(!seen16(x,y+k*5))continue;g.globalAlpha=n*.6*(1-k/8);box16(g,x-4+Math.sin(t*2+k)*3,y+k*5,8,1,'#ffd68a');g.globalAlpha=1}
 }
 if(gun>.3&&h>15.5)for(let k=0;k<22;k++){const x=(k*173)%560+640,y=560+(k*61)%190,f=(t*.4+k*.37)%1;if(!seen16(x,y))continue;g.globalAlpha=Math.sin(f*Math.PI)*.7*gun;box16(g,x,y,7,1,'#ffe3a6');g.globalAlpha=1}
}
const isikGun24=new Map();function isiklar24(i){if(!base16.pic)return glow16;if(!isikGun24.has(i)){const eski=glow16.slice(),kapali=stops14.map((_,k)=>kapi17[k]).slice(i+1),L=isikBul24(full16(i)).filter(([x,y,l])=>l||!kapali.some(([a,b])=>Math.abs(x-a)<56&&y<b+6&&y>b-52));isikGun24.set(i,L);glow16.length=0;glow16.push(...eski)}return isikGun24.get(i)}
function isik24(cv,g,t,h){
 const L24=isiklar24(day16())
 let k=cv.golge24;if(!k||!k.isConnected){k=cv.golge24=sheet16(640,384)[0];k.className='pixels9 city9 golge24';k.setAttribute('aria-hidden','true');cv.after(k)}
 const q=k.getContext('2d'),n=gece24(h),[d,u]=katman24(L24)
 q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.fillStyle='rgb('+ton24(h)+')';q.fillRect(0,0,640,384)
 if(n<.6){q.globalCompositeOperation='multiply';q.globalAlpha=1-n;bulutGolge24(q,t,'#cfdcf6',.5);q.globalAlpha=1}
 if(n>.02){
  q.globalCompositeOperation='lighter';q.globalAlpha=n;q.drawImage(d,0,0);q.globalAlpha=1
  // Açık görev mekânı ve oyuncu çevresi biraz daha aydınlık; oyuncu geceleri yolunu görür.
  const m=motion63;if(m&&!m.inside)yumak24(q,(m.xy[0]+64)/2,(m.xy[1]+30)/2,40,'rgba(255,220,170,',.6*n)
  if(day16()>=4)yumak24(q,514,75,80,'rgba(255,190,220,',.55*n)
  // Deniz feneri yavaşça döner
  const a=t*.42,X=280,Y=200;for(const s of [0,Math.PI]){const w=q.createRadialGradient(X,Y,4,X,Y,190);w.addColorStop(0,'rgba(255,240,190,'+.2*n+')');w.addColorStop(1,'rgba(255,240,190,0)');q.fillStyle=w;for(const v of [.05,.09,.13,.17]){q.beginPath();q.moveTo(X,Y);q.lineTo(X+Math.cos(a+s-v)*190,Y+Math.sin(a+s-v)*95);q.lineTo(X+Math.cos(a+s+v)*190,Y+Math.sin(a+s+v)*95);q.fill()}}
  g.globalAlpha=n*.75;g.drawImage(u,0,0,1280,768);g.globalAlpha=1
 }
 gokIsigi24(g,t,h)
}
lights16=function(g){const h=hour9();if(h>17.3)pencere24(g,isiklar24(day16()),h,performance.now()/1000)}
// Eski parlak yeşil ağaçlar ışıktan etkilenmiyordu; adadaki ağaç çizimiyle değişti.
let agac24='';const ek24=extra11
extra11=function(){
 if(!agac24){const [c,g]=sheet16(32,42);tree16(g,15,38);agac24=c.toDataURL()}
 return ek24().replace(/<svg class="birdTree11" style="([^"]*)".*?<\/svg>/g,(_,s)=>'<svg class="birdTree11" style="'+s+'" viewBox="0 0 32 42"><image href="'+agac24+'" width="32" height="42" style="image-rendering:pixelated"/></svg>')
}
// Lambaları ve camları haritanın kendisinden bulur: kapalı mekânın camı da, lambası da listeye girmez.
function isikBul24(c){
 const W=1280,H=768,d=c.getContext('2d').getImageData(0,0,W,H).data,out=[],i=(x,y)=>(y*W+x)*4
 const krem=k=>d[k]>240&&d[k+1]>225&&d[k+2]>170,altin=k=>d[k]>225&&d[k+1]>150&&d[k+1]<225&&d[k+2]<130,koyu=k=>d[k]<100&&d[k+1]<80&&d[k+2]<110,cam=k=>d[k+2]>140&&d[k+1]>120&&d[k]<150&&d[k+2]-d[k]>50
 for(let y=6;y<H-12;y++)for(let x=6;x<W-6;x++){const k=i(x,y)
  if(krem(k)&&!krem(k-4)&&!krem(k-W*4)){let w=1,h=1;while(w<7&&krem(k+w*4))w++;while(h<7&&krem(k+h*W*4))h++
   if(w<2||w>5||h<2||h>5)continue;const m=k+(w>>1)*4,n=k+(h>>1)*W*4
   if(altin(n-4)&&altin(n+w*4)&&altin(m-W*4)&&altin(m+h*W*4)&&koyu(n-12)||altin(n-4)&&altin(n+w*4)&&koyu(n-8)&&koyu(n+w*4+4))out.push([x+(w>>1),y+(h>>1),1]);continue}
  if(cam(k)&&!cam(k-4)&&!cam(k-W*4)){let w=1,h=1;while(w<12&&cam(k+w*4))w++;while(h<12&&cam(k+h*W*4))h++
   if(w<2||w>9||h<2||h>9)continue;const sag=k+w*4,ust=k-W*4;if(!koyu(k-4)||!koyu(sag)&&d[sag+2]-d[sag]>30||!koyu(ust)&&!krem(ust)&&!krem(ust+4)||x>900&&y<190)continue
   const X=x+(w>>1),Y=y+(h>>1);if(!out.some(a=>!a[2]&&Math.abs(a[0]-X)<8&&Math.abs(a[1]-Y)<8))out.push([X,Y])}
 }
 return out
}
