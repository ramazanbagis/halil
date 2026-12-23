// ================= V18 · Dönüşen şehir =================
// Şehir, bitmiş günlerin kaydından çizilir; yeni bir puan ya da kayıt alanı yoktur.
// 2: ilk seferde doğru · 1: hata düzeltildi · 0: hata açık kaldı
function iz18(i){
 const w=runbook?.[i];if(!w)return null
 const h=G?.hist?.[i],ilk=h?h.score:2,son=h?lastTry(h).score:2,hata=(w.mistakes?.length||0)>0
 const d=son<2?0:ilk<2||hata?1:2
 return i===1&&w.intervention?.kind===2?Math.min(1,d):d
}
const sozler18=[
 ['İskelede yükler birikti. Plan netleşmeden taşınamıyor.','Planı düzelttin, ekip iskeleyi toparlıyor.','İskele düzenlendi. İlk konuklar adaya çıktı.'],
 ['Saat kulesinin onarımı durdu. Bütçe farkı hâlâ belirsiz.','Saat kulesi iskelede, onarım yarına sarktı.','Saat kulesi zamanında süslendi. Daha çok konuk geldi.'],
 ['Gişede kalabalık var. Hangi biletin geçerli olduğu bilinmiyor.','Gişe yeniden açıldı, kuyruk çözülüyor.','Gişe açık. Konuklar biletleriyle sırada.'],
 ['Sunucu üssü ısındı, sokak ışıkları yanıp sönmüyor.','Sunucu üssü onarıldı. Işıklar geri geldi.','Festival ışıkları yandı.'],
 ['Feribotlar plansız geldi, iskelede sıkışıklık var.','Seferler yeniden sıralandı, iskele rahatlıyor.','Feribotlar sırayla yanaşıyor. Ada doluyor.'],
 ['Sahne hazır ama kararın dayanağı eksik.','Sahne hazır. Kararını düzelterek tamamladın.','Sahne hazır. Sıra festivalde.']]
sozler18[3][0]='Sunucu üssü ısındı, sokak ışıklarının çoğu sönük.'
function sehirSoz18(i,d){
 let s=sozler18[i]?.[d??2]||''
 if(i===3&&d===2&&runbook[3]?.environment?.channels===1)s='Işıklar yandı ama tek kanal yalnız yarısına yetti.'
 return s
}
let gunSayisi18=null
const biten18=()=>gunSayisi18??(B?.guide&&!opening62()?runbook?.length||0:0)
const koni18=(g,x,y)=>{box16(g,x-3,y-1,7,2,C16.ink);box16(g,x-2,y-3,5,2,'#ff8b56');box16(g,x-1,y-5,3,2,'#fffbe7');box16(g,x,y-7,1,2,'#ff8b56')}
function feribot18(g,x,y,t,n){
 if(!seen16(x,y,50))return;y+=t==null?0:Math.sin(t*1.6+x)*1.3
 box16(g,x-33,y+9,66,2,'#a5f5d4');box16(g,x-32,y-3,64,11,C16.ink);box16(g,x-31,y-2,62,5,'#fffbe7');box16(g,x-29,y+3,58,4,'#ef5652')
 for(let k=0;k<n;k++)kisi17(g,yuz18(k+x),x-22+k*9,y-2,t,{s:.6})
 box16(g,x+16,y-16,13,14,C16.ink);box16(g,x+17,y-15,11,12,'#5fc7d8');box16(g,x+19,y-12,7,4,'#ffefb2');box16(g,x-32,y-9,48,1,C16.wood);box16(g,x-31,y-15,1,12,C16.ink);box16(g,x-30,y-15,7,4,C16.pink)
}
function iskelet18(g,x,y,w,h,t,ortu){ // onarım iskelesi
 for(let k=0;k<=w;k+=w/2){box16(g,x+k,y,2,h,C16.ink);box16(g,x+k,y,1,h,'#d7a15f')}
 for(let k=6;k<h;k+=14){box16(g,x-2,y+k,w+5,3,C16.ink);box16(g,x-1,y+k,w+3,1,'#e9995e')}
 if(ortu){box16(g,x+1,y+8,w-1,26,'#39708d');for(let k=3;k<w-2;k+=6)box16(g,x+k,y+8,2,26,'#4b88a6')}
}
const isci18=(g,x,y,t,k=0)=>{kisi17(g,1,x,y,t==null?null:t+k,{s:.72,hand:true,look:false});if(t!=null&&Math.sin(t*7+k)>.6)box16(g,x+9,y-19,2,2,C16.gold)}
const lamba18=[[320,108],[320,152],[284,186],[356,186],[320,238],[236,176],[404,176],[566,188],[612,186],[654,188],[320,300],[250,470],[390,470],[470,500]]
const gezgin18=[[214,540],[396,540],[300,476],[352,214],[288,214],[446,476],[262,160],[380,160],[320,132],[340,522],[238,206],[404,206],[182,532],[476,546],[706,206],[742,206],[900,206],[936,212],[974,206],[1012,214],[1052,206],[1092,212],[918,232],[1072,232],[996,236],[330,260],[306,560],[430,562]]
function sehir18(g,t){
 const n=biten18();if(!n)return
 const d=[0,1,2,3,4,5].map(i=>i<n?iz18(i):null)
 // İskele: yükler
 if(d[0]===2&&seen16(200,555,90)){for(const [x,y] of [[142,558],[160,558],[151,547],[490,558],[472,558]])crate16(g,x,y);bunting16(g,196,540,300,540,t??2,1)}
 if(d[0]===1&&seen16(200,555,90)){for(const [x,y] of [[142,558],[160,558],[226,561]])crate16(g,x,y,x>200);koni18(g,252,572);isci18(g,212,574,t)}
 if(d[0]===0&&seen16(240,550,120)){for(const [x,y,o] of [[196,560,1],[214,556,0],[232,562,1],[222,545,0],[250,558,1],[268,563,0],[180,564,0]])crate16(g,x,y,!!o);for(const x of [172,292])koni18(g,x,575)}
 // Saat kulesi
 if(d[1]===2){bunting16(g,206,48,262,62,t??2,2);bunting16(g,214,112,300,104,t??2,3);if(seen16(190,54,20))for(let k=0;k<8;k++){const a=k*Math.PI/4;if(t==null||(Math.floor(t*2)+k)%3)box16(g,190+Math.cos(a)*15,54+Math.sin(a)*15,2,2,'#ffe089')}}
 if(d[1]!=null&&d[1]<2&&seen16(192,60,50)){iskelet18(g,174,20,32,88,t,d[1]===0);if(d[1])isci18(g,190,55,t);else koni18(g,214,118)}
 // Gişe
 if(d[2]===2)for(let k=0;k<5;k++)if(seen16(400-k*11,128,20))kisi17(g,yuz18(k+3),408-k*11,130+k*2,t,{s:.7,paper:true})
 if(d[2]===1){for(let k=0;k<2;k++)kisi17(g,yuz18(k+3),408-k*12,131,t,{s:.7});isci18(g,440,128,t,2);koni18(g,424,132)}
 if(d[2]===0){for(let k=0;k<8;k++)kisi17(g,yuz18(k+3),372+k*8+k%2*3,124+k*5%14,t,{s:.7,hand:k%3===0,left:k%2});for(const x of [418,430,442])koni18(g,x,134);if(seen16(436,106,20)){box16(g,424,100,26,9,C16.ink);box16(g,425,101,24,7,'#ef5652');box16(g,429,104,16,1.6,'#fffbe7')}}
 // Işıklar: kurduğun kanal sayısı kadar
 if(d[3]!=null){
  const pay=d[3]===0?.3:runbook[3].environment?.channels===1?.5:1
  lamba18.forEach(([x,y],k)=>{if(!seen16(x,y,14))return;const on=(k*5%lamba18.length)/lamba18.length<pay
   box16(g,x-1,y-15,2,15,C16.ink);box16(g,x-3,y-20,7,6,C16.ink);box16(g,x-2,y-19,5,4,on?'#fff1a8':'#5a5674')
   if(on){g.globalAlpha=.16+(t==null?0:Math.sin(t*2+k)*.03);oval16(g,x,y-16,13,10,'#ffe089');g.globalAlpha=1}})
  if(d[3]===0){smoke16(g,512,116,t??3);smoke16(g,530,122,(t??3)+2);koni18(g,500,196);koni18(g,532,198)}
  if(d[3]===1)isci18(g,506,196,t,1)
 }
 // Feribotlar
 const gemi=d[4]===2?3:d[4]===1?2:d[0]===2||d[4]===0?1:0
 for(let k=0;k<gemi;k++)feribot18(g,[320,188,451][k],690,t,5-k)
 if(d[4]===0&&seen16(320,620,60)){for(let k=0;k<14;k++)kisi17(g,yuz18(k),311+k%2*13+k%3,588+k*5,t,{s:.66,hand:k%5===0});koni18(g,300,584);koni18(g,342,584)}
 // Konuklar: her iyi gün adayı doldurur
 const kac=Math.min(gezgin18.length,d.reduce((s,v)=>s+(v==null?0:[1,3,5][v]),0))
 for(let k=0;k<kac;k++){const [x,y]=gezgin18[k];if(!seen16(x,y,30))continue;const m=k%3===0&&t!=null,q=m?(t*7+k*11)%48:0,f=q<24?q:48-q;kisi17(g,yuz18(k*3+1),x+f,y,t,{s:.72,way:m?t*7:0,left:q>=24,phone:k%4===1,hand:k%7===2})}
}
const canliEski18=live16
live16=function(g,t,h,i=day16()){canliEski18(g,t,h,i);if(i>0||gunSayisi18!=null)sehir18(g,reduced()?null:t)}
// ---------- Gün sonu: önce mekân, sonra sahne, sonra bütün ada ----------
const yerler18=[[230,560],[200,86],[424,118],[480,170],[320,610],[1024,116]]
function kamera18(g,W,cx,cy,boy){
 const s=100/boy,vw=W/s;cx=Math.max(vw/2,Math.min(1280-vw/2,cx));cy=Math.max(boy/2,Math.min(768-boy/2,cy))
 g.translate(W/2-cx*s,50-cy*s);g.scale(s,s);view16=[cx-vw/2-10,cy-boy/2-10,cx+vw/2+10,cy+boy/2+10]
}
function goster18(g,pic,gun,sayi,t){gunSayisi18=sayi;try{g.drawImage(pic,0,0);live16(g,t??6.6,17,gun)}finally{gunSayisi18=null}}
function sehirKare18(host,i){
 ready16.then(()=>{if(!host.isConnected)return;const pic=full16(i)
  koy18(host,'sehir',innerWidth<700?170:250,(g,t,W)=>{kamera18(g,W,...yerler18[i],150);goster18(g,pic,i,i+1,t)})})
}
function sehirFilmi18(host,n){ // n: biten gün sayısı
 ready16.then(()=>{
  if(!host.isConnected)return
  const once=full16(Math.max(0,n-1)),son=n?full16(Math.min(5,n)):once,[x,y]=n?yerler18[n-1]:[150,150];let bas=null
  host.querySelector('.lens67').hidden=true;host.classList.add('sehirFilm18')
  koy18(host,'film',host.clientHeight||260,(g,t,W)=>{
   if(t==null){kamera18(g,W,x,y,260);return goster18(g,son,Math.min(5,n),n,null)}
   bas??=t;const s=t-bas,a=ease16((s-3.4)/1.5),b=ease16((s-6.6)/2.6)
   const cx=(x+(1024-x)*a)*(1-b)+640*b,cy=(y+(116-y)*a)*(1-b)+250*b,boy=(200+Math.sin(Math.PI*a)*120)*(1-b)+510*b
   const q=n?s<3.4?ease16((s-1.1)/1.1):s<4.9?0:ease16((s-5)/1):1,sahnede=s>=3.4&&s<6.6
   g.save();kamera18(g,W,cx,cy,boy)
   if(q<1||sahnede)goster18(g,once,Math.max(0,n-1),sahnede?n:n-1,t)
   if(q>0){const [l,u,r,d]=view16;g.save();if(q<1){g.beginPath();g.rect(l,u,(r-l)*q,d-u);g.clip()}goster18(g,son,Math.min(5,n),n,t);g.restore();if(q<1){g.fillStyle='#fff1a8';g.fillRect(l+(r-l)*q-1,u,2.5,d-u)}}
   g.restore()
  })
 })
}
const buyume18=growth14
growth14=function(box,n,tekrar){
 buyume18(box,n,tekrar);box.classList.add('film18')
 if(n>=6||n<0)return
 const f=box.querySelector('.frame67');sehirFilmi18(f,n)
 if(n)f.insertAdjacentHTML('afterend','<p class="sonuc18">'+esc(sehirSoz18(n-1,iz18(n-1)))+'</p>')
}
