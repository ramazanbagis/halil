// ================= V17 · Perde ve sinematik açılış =================
// Tek perde: arkada tek tuval, önde konuşma kutusu. Oyun durumunu yalnızca okur.
let per17=null
const yumus17=(a,b,q)=>a+(b-a)*ease16(q)
function perde17(){
 if(per17?.el.isConnected)return per17
 hazirla17()
 mount('<main class="perde17"><canvas class="arka17" aria-hidden="true"></canvas><div class="kara17" aria-hidden="true"></div><div class="ust17"></div><div class="yazi17" aria-live="polite"></div><section class="kutu17" hidden></section></main><dialog id="guide"></dialog>',topline())
 const el=document.querySelector('.perde17'),cv=el.querySelector('.arka17'),p=per17={el,cv,g:cv.getContext('2d'),kutu:el.querySelector('.kutu17'),ust:el.querySelector('.ust17'),yazi:el.querySelector('.yazi17'),kara:el.querySelector('.kara17'),t:0,sc:null,dur:false,map:null}
 cv.onclick=()=>p.tik?.()
 ready16.then(()=>{p.map=full16(0);p.calm?.()})
 let prev=null
 const kare=ms=>{
  if(!cv.isConnected){if(per17===p)per17=null;return}
  const dt=prev==null?0:Math.min(.1,(ms-prev)/1000)
  if(prev==null||ms-prev>=30){prev=ms;if(!p.dur){p.t+=dt;p.adim?.(dt)}ciz17(p,false)}
  requestAnimationFrame(kare)
 }
 // Hareket azaltma: yalnız adım değişince, görseller çözülünce sabit kare çizilir.
 p.calm=()=>{if(reduced())for(const ms of [0,150,600])setTimeout(()=>cv.isConnected&&ciz17(p,true),ms)}
 if(reduced())p.calm();else requestAnimationFrame(kare)
 return p
}
function ciz17(p,calm){
 const w=p.cv.clientWidth,h=p.cv.clientHeight,g=p.g;if(!w||!h)return
 if(p.cv.width!==w||p.cv.height!==h){p.cv.width=w;p.cv.height=h}
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;g.fillStyle='#17152c';g.fillRect(0,0,w,h)
 const hedef=p.kutu.hidden?h:p.kutu.offsetTop
 p.tepe=calm||!p.tepe||Math.abs(p.tepe-hedef)<1||p.kutu.hidden?hedef:p.tepe+(hedef-p.tepe)*.16;const top=p.tepe // kutu büyüyünce kadraj yumuşak kayar
 p.sc?.(g,w,h,calm?null:p.t,top)
 const pc=p.kutu.querySelector('.portre17');if(pc){const [who,note]=pc.dataset.kim.split(',').map(Number);portre17(pc.getContext('2d'),who,calm?null:p.t,{talk:p.konus,note})}
}
// Harita kamerası: merkez, görünen yükseklik (harita pikseli). Kadraj haritanın dışına taşmaz.
function harita17(g,w,h,p,cx,cy,boy,t,top=h,enaz=110){
 if(!p.map)return
 const k=Math.max(Math.min(h/boy,w/enaz),w/(boy*2.1),h/768),vw=w/k,vh=h/k;cy+=(h-top)/2/k
 cx=Math.max(vw/2,Math.min(1280-vw/2,cx));cy=Math.max(vh/2,Math.min(768-vh/2,cy))
 g.setTransform(k,0,0,k,w/2-cx*k,h/2-cy*k);g.drawImage(p.map,0,0);view16=[cx-vw/2-10,cy-vh/2-10,cx+vw/2+10,cy+vh/2+10];live16(g,t??6.6,10.2,0)
}
const H17=.74
function halk17(g,t,liste){for(const [id,x,y,v,d] of liste){const n=t==null?20:(t*Math.abs(v)+id*13)%(2*d),f=n<d?n:2*d-n;kisi17(g,100+id,x+f*Math.sign(v),y,t,{s:H17,way:t==null?0:t*Math.abs(v),left:(n<d)!==(v>0)})}}
const sokak17=[[18,232,196,8,60],[20,350,150,-7,50],[24,340,238,9,60],[27,300,262,-6,40],[31,270,164,7,46]]
// Oda: gerçek iç mekân görseli + mekâna özgü eşya. Kadraj konuşma kutusunun üstünde kalan alana göre kurulur.
function oda17(g,w,h,top,room,yer,t,ciz,yakin=1){
 const k=Math.max(Math.min(w/190,top/112),1.7)*yakin,x0=w/2-205*k,y0=top*.56-146*k
 g.setTransform(k,0,0,k,x0,y0);const im=art9('room'+room);if(im.naturalWidth)g.drawImage(im,0,0,410,270)
 view16=[0,0,410,270];arkaplan17(g,yer,t);esya17(g,yer,t);ciz(k)
}
function masa17(g,x,y,w,c='#e0a05e'){box16(g,x-w/2-1,y-13,w+2,9,C16.ink);box16(g,x-w/2,y-12,w,5,c);box16(g,x-w/2,y-7,w,2,'#a8643f');for(const q of [x-w/2+2,x+w/2-5]){box16(g,q-1,y-4,5,9,C16.ink);box16(g,q,y-4,3,8,'#8a4a35')}}
function ekran17(g,x,y,w,h,c='#173d52'){box16(g,x-1,y-1,w+2,h+2,C16.ink);box16(g,x,y,w,h,'#4a5478');box16(g,x+1,y+1,w-2,h-2,c);box16(g,x+w/2-2,y+h+1,4,3,C16.ink)}
function esya17(g,yer,t){
 const s=t??2
 if(yer===0){masa17(g,205,143,62);box16(g,182,129,30,8,C16.ink);box16(g,183,130,28,6,'#dff3ff');for(let k=0;k<4;k++)box16(g,185+k*6,131+k%2*2,4,1.5,flags16[k]);box16(g,217,128,3,6,C16.pink);box16(g,222,130,7,5,'#fffbe7');frame16(g,268,86,26,18,'#fff3d9');for(let k=0;k<6;k++)box16(g,271+k%3*7,89+(k>2?7:0),5,4,flags16[k%4])}
 if(yer===1){masa17(g,205,143,70,'#ff94b8');ekran17(g,192,112,27,17,'#fff3d9');box16(g,195,116,9,8,C16.pink);box16(g,207,116,9,8,C16.sea);frame16(g,172,126,10,6,C16.gold);box16(g,228,127,9,6,'#fffbe7');box16(g,229,129,6,1,C16.ink)}
 if(yer===2)for(const x of [150,240]){frame16(g,x,96,22,42,'#39406a');for(let k=0;k<5;k++){box16(g,x+3,100+k*7,16,5,'#252444');for(let q=0;q<3;q++)box16(g,x+5+q*4,102+k*7,2,1.6,Math.sin(s*1.3+k*2+q*1.7+x)>0?'#70ffb8':'#3f7f8a')}}
 if(yer===2){masa17(g,205,140,40);ekran17(g,194,111,23,15);for(let k=0;k<3;k++)box16(g,197,114+k*3,8+k*3,1.5,'#70ffe0')}
 if(yer===3){masa17(g,205,143,56);ekran17(g,196,110,29,18);for(let k=0;k<6;k++){const q=5+4*Math.sin(s*.9+k);box16(g,199+k*4,125-q,3,q,flags16[k%4])}
  box16(g,181,117,5,15,C16.ink);box16(g,182,118,3,13,'#fff0cf');for(let k=0;k<4;k++){const a=s*.7+k*Math.PI/2;line16(g,183,118,183+Math.cos(a)*9,118+Math.sin(a)*9,'#2f8a6a',1.5)}}
 if(yer===4){for(const x of [160,190,220,250]){box16(g,x-5,118,10,12,C16.ink);box16(g,x-4,119,8,10,'#795bbb')}masa17(g,205,143,108,'#c98352');for(const x of [165,192,219,244]){box16(g,x-5,130,10,5,'#fffbe7');box16(g,x-3,131,6,1,'#7a86b0');box16(g,x-3,133,4,1,'#7a86b0')}}
 if(yer===5){masa17(g,205,143,64);for(let k=0;k<4;k++)box16(g,180+k%2,129-k*3,14,3,[C16.sea,C16.gold,C16.pink,C16.violet][k]);box16(g,204,128,12,7,'#fffbe7');box16(g,206,130,8,1,'#7a86b0');box16(g,206,132,5,1,'#7a86b0');box16(g,224,121,2,12,C16.ink);box16(g,219,117,10,5,C16.gold);frame16(g,268,92,28,40,'#8a4a35');for(let j=0;j<3;j++)for(let k=0;k<6;k++)box16(g,271+k*4,95+j*12,3,9,flags16[(j+k)%4])}
}
// Arkadaki ekip kendi işine devam eder
const arka17=[[21,28],[25,28],[23,30],[29,20],[22,26],[24,30]]
function arkaplan17(g,yer,t){
 const [a,b]=arka17[yer],n=t==null?22:(t*11)%120,f=n<60?n:120-n
 kisi17(g,100+a,142+f,112+f*.05,t,{way:t==null?0:t*11,left:n>=60,paper:true})
 kisi17(g,100+b,294,141,t,{left:true,note:true,look:true});box16(g,300,137,17,11,C16.ink);box16(g,301,138,15,4,'#e0a05e')
}
// ---------- Konuşma kutusu ----------
const kimAd17=who=>who>=100?['Müşteri','Festival ziyaretçisi']:who===4?['Selin','TAMAR değerlendiricisi']:[staff[who][0],staff[who][2]]
let yaz17=0
function kutu17(o){ // who, text, soru, alt (html), note, tik
 const p=perde17(),[ad,rol]=kimAd17(o.who);clearInterval(yaz17)
 p.kutu.hidden=false;p.kutu.className='kutu17'+(o.soru?' soru17':'')
 p.kutu.innerHTML='<canvas class="portre17" width="48" height="48" aria-hidden="true" data-kim="'+o.who+','+(o.note?1:0)+'"></canvas><div class="soz17"><strong>'+esc(ad)+'<small>'+esc(rol)+'</small></strong><p tabindex="-1" aria-live="polite">'+esc(o.text)+'</p></div>'+(o.alt||'')
 const el=p.kutu.querySelector('.soz17 p')
 p.konus=true;p.tik=null
 let bitir=()=>{p.konus=false;el.textContent=o.text;clearInterval(yaz17)}
 if(reduced())bitir()
 else{ // yazı akarken metnin tamamı yer tutar; kutu zıplamaz
  let n=0;const say=()=>{n+=o.soru?6:3;if(n>=o.text.length)return bitir();el.innerHTML=esc(o.text.slice(0,n))+'<span class="bekle17">'+esc(o.text.slice(n))+'</span>'};say();yaz17=setInterval(say,45)
 }
 if(o.tik){const git=()=>{if(p.konus&&!reduced())bitir();else o.tik()};p.tik=git;const d=p.kutu.querySelector('.ileri17');if(d){d.onclick=git;d.onkeydown=e=>{if(e.repeat)e.preventDefault()};d.focus({preventScroll:true})}}
 else el.focus({preventScroll:true})
 p.calm()
}
const ileri17=(ad='Devam')=>'<div class="nav69"><span></span><button type="button" class="gold69 ileri17">'+esc(ad)+' →</button></div>'
function karart17(p,q){p.kara.style.opacity=String(Math.max(0,Math.min(1,q)))}
// ---------- Sinematik ----------
// d: saniye. Oynatma kendiliğinden ilerler; tıklama sonraki cümleye geçer.
const film17=[
 {d:3.6,sahne:1,baslik:['ADAFEST','Bilet satışlarına 6 gün kaldı.']},
 {d:4.2,sahne:1,anlat:'Her yıl binlerce insan bu adada buluşuyor. Bu yıl festivalin şimdiye kadarki en büyük katılıma ulaşması bekleniyor.'},
 {d:3.2,sahne:1,anlat:'Ancak bilet satış sisteminin hazır olup olmadığı henüz bilinmiyor.'},
 {d:1.7,sahne:2},
 {d:4.8,sahne:3,who:108,soz:'Bir dakika… Ben sadece koltuğumu değiştirdim. Neden iki bilet için ödeme yapıyorum?'},
 {d:4.9,sahne:3,who:2,soz:'Ece, sanırım bir problemimiz var. Satışlar başladığında bunun yüzlerce kişinin başına geldiğini düşünsene.'},
 {d:3.6,sahne:4,anlat:'Peki ya binlerce kişi aynı anda sisteme girerse?'},
 {d:1.6,sahne:5},
 {d:3.4,sahne:5,who:0,soz:'Sonunda geldin! Ben Ece, test ekibinin koordinasyonundan sorumluyum.'},
 {d:5.2,sahne:5,who:0,soz:'Seni buraya çağırmamızın bir sebebi var. Altı gün sonra bilet satışlarını açmamız gerekiyor. Ama sistemin buna hazır olduğundan emin değiliz.'},
 {d:4.9,sahne:5,who:0,soz:'Bu süreçte testleri yönetecek, ekibimize yardımcı olacak ve sonunda satışlara başlayıp başlayamayacağımıza karar vereceksin.'},
 {d:3.7,sahne:5,who:0,yuru:1,soz:'Ama önce seni ekiple tanıştırayım. Herkesin sana danışmak istediği birkaç konu var.'},
 {d:3.6,sahne:5,who:0,yuru:1,soz:'Şimdilik senden kesin kararlar beklemiyoruz. Sadece bu problemlere nasıl yaklaştığını merak ediyoruz.'},
 {d:1e9,sahne:5,who:0,yuru:1,soz:'Altı günün sonunda aynı konulara tekrar bakacağız. Bakalım fikrin ne kadar değişecek.'}
]
{let a=0;for(const f of film17){f.t=a;a+=f.d}}
const bas17=n=>film17.find(f=>f.sahne===n).t,yuru17=film17.find(f=>f.yuru).t
function sinema17(){
 const p=perde17();let T=0,no=-1
 p.el.classList.add('film17');karart17(p,reduced()?0:1)
 const atla=()=>{p.adim=null;p.tik=null;p.dur=false;p.el.classList.remove('film17');p.yazi.innerHTML='';karart17(p,0);yol17(0)}
 const gec=()=>{if(no<film17.length-1){T=film17[no+1].t+(reduced()?.01:0);if(p.dur)durdur();kur()}}
 const durdur=()=>{p.dur=!p.dur;const b=p.ust.querySelector('.dur17');if(b){b.textContent=p.dur?'▶ Sürdür':'❚❚ Duraklat';b.setAttribute('aria-pressed',String(p.dur))}}
 p.ust.innerHTML='<span></span><div class="arac17">'+(reduced()?'':'<button type="button" class="dur17" aria-pressed="false">❚❚ Duraklat</button>')+'<button type="button" class="atla17">Sinematiği atla ›</button></div>'
 p.ust.querySelector('.atla17').onclick=atla;if(p.ust.querySelector('.dur17'))p.ust.querySelector('.dur17').onclick=durdur
 const kur=()=>{
  const i=film17.findLastIndex(f=>f.t<=T);if(i===no)return
  no=i;const f=film17[i],son=i===film17.length-1
  p.yazi.className='yazi17'+(f.baslik?' baslik17':'')
  p.yazi.innerHTML=f.baslik?'<h1>'+f.baslik[0]+'</h1><p>'+f.baslik[1]+'</p>':f.anlat?'<p>'+esc(f.anlat)+'</p>':''
  if(f.sahne===3)p.yazi.innerHTML='<div class="sepet17" role="img" aria-label="Bilgisayar ekranı: sepette A1 ve B5 olmak üzere iki bilet var"><b>Sepetim</b><span>Koltuk A1</span><span>Koltuk B5</span><em>2 bilet</em></div>'
  if(f.soz){kutu17({who:f.who,text:f.soz,alt:ileri17(son?'Ece ile adayı keşfet':'Devam'),tik:son?atla:gec});if(son)p.ust.innerHTML=''}
  else{
   clearInterval(yaz17);p.konus=false;p.kutu.hidden=true;p.kutu.innerHTML='';p.tik=gec
   if(reduced()){if(!f.baslik&&!f.anlat)return gec();const b=document.createElement('button');b.type='button';b.className='gold69 ileri17';b.textContent='Devam →';b.onclick=gec;p.yazi.append(b);b.focus({preventScroll:true})}
  }
  p.calm()
 }
 p.adim=dt=>{T+=dt;kur()
  // Sahne geçişleri: siyahtan açılış ve kısa kararma
  let k=T<1.8?1-ease16(T/1.8):0
  for(const n of [3,4,5]){const q=T-bas17(n);if(q>-.35&&q<.45)k=Math.max(k,q<0?1+q/.35:1-q/.45)}
  karart17(p,k)
 }
 p.sc=(g,w,h,t,top)=>{
  const f=film17[Math.max(0,no)],s=f.sahne,q=T-bas17(s)
  if(s===1){
   const u=reduced()?[.12,.45,.95][no]:q/11
   const [cx,cy,boy]=u<.45?[yumus17(235,320,u/.45),yumus17(620,400,u/.45),yumus17(270,300,u/.45)]:[yumus17(320,990,(u-.45)/.55),yumus17(400,150,(u-.45)/.55),yumus17(300,250,(u-.45)/.55)]
   harita17(g,w,h,p,cx,cy,boy,t);const r=t==null?1:ease16(q/5.5)
   sail16(g,60+r*194,712-r*92,t??1,1,r<1&&t!=null)
   if(t!=null)for(let k=0;k<4;k++)gull16(g,120+q*38+k*46,560-q*26+Math.sin(q*1.2+k)*18+k*13,q+k*.7,1)
   halk17(g,t,[[18,190,520,8,50],[20,380,500,-7,60],[13,905,214,9,70],[30,980,226,-8,60],...sokak17])
  }else if(s===2)harita17(g,w,h,p,yumus17(360,418,q/1.5),yumus17(160,112,q/1.5),yumus17(260,96,q/1.5),t)
  else if(s===3){
   oda17(g,w,h,top,2,1,t,()=>{
    const d=f.who===2,u=d?(t==null?1:ease16((T-f.t)/1)):0
    kisi17(g,108,196,170,t,{talk:!d&&p.konus,hand:!d,left:false})
    kisi17(g,2,yumus17(262,226,u),166,t,{left:true,way:u>0&&u<1?u*36:0,talk:d&&p.konus,phone:d&&u>.6})
   },1+.08*ease16(q/9))
  }else if(s===4){
   const u=t==null?1:q/3.6
   if(u<.4)harita17(g,w,h,p,510,148,yumus17(150,112,u/.4),t)
   else{harita17(g,w,h,p,yumus17(700,808,(u-.4)/.5),195,150,t);for(let k=0;k<30;k++){const ana=k<22,j=ana?k:k-22,r=j%2,x=(ana?800:812)-Math.floor(j/2)*13-r*5,y=(ana?192:150)+r*11,a=t==null?1:ease16((u-.38-k*.009)/.22);if(a>0)kisi17(g,118+k%16,x-(1-a)*90,y,t,{s:H17,way:a<1?a*90:0})}}
  }else{
   const c=ease16(q/1.5),y=T>=yuru17?Math.min(46,(T-yuru17)*(t==null?100:7)):0,a=t==null?1:c
   harita17(g,w,h,p,322,576-y*.8,t==null?124:yumus17(165,124,q/3),t,top)
   sail16(g,286,632,t??1,1,false)
   const way=y>0&&y<46&&t!=null?y*2:0
   kisi17(g,0,336,588-y,t,{s:H17,left:!way,talk:p.konus,hand:!way&&p.konus,way})
   kisi17(g,-1,yumus17(296,312,a*1.6),yumus17(630,590,a)-Math.max(0,y-5),t,{s:H17,way:a<1?a*50:way})
  }
 }
 if(reduced())T=.01
 kur()
}
