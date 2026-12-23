/* ================= AdaFest V16 · Görsel katman =================
   Bu bölüm oyun durumunu yalnızca okur. Kayıt, puan ve rastgelelik dizisine dokunmaz.
   Koordinatlar 1280 × 768 harita pikselidir (oyun koordinatı + 64, + 38). */
const C16={ink:'#252444',wood:'#503249',plank:'#e9995e',plank2:'#d78850',lit:'#ffc985',grass:'#86cf57',grass2:'#94d659',dark:'#52984d',mid:'#66b94b',sand:'#f9dc87',path:'#efc781',shade:'#459768',cream:'#fff1c3',stone:'#ffe4ad',brick:'#bf7760',teal:'#5fa4b7',glass:'#ffefb2',gold:'#ffc441',pink:'#ff578c',violet:'#795bbb',plum:'#543357',sea:'#39bfca',steel:'#8eadd2'}
const flags16=['#ffc441','#ff578c','#39bfca','#795bbb']
const SEA16=['#248ec1','#23a8c8','#39bfca','#5dd6cc','#a5f5d4','#edffff']
const ROOF16=[['#ff8b56','#cf4a44'],['#5fc7d8','#2b89a6'],['#ffcf5c','#df8b34'],['#c79bf0','#795bbb'],['#ff94b8','#c1487f'],['#78cf90','#2f8a6a']]
const day16=()=>!B?.task||opening62()?0:Math.min(5,Math.max(0,B?.i||0))
function sheet16(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:false});g.imageSmoothingEnabled=false;return [c,g]}
const box16=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
const frame16=(g,x,y,w,h,c,ink=C16.ink)=>{box16(g,x,y,w,h,ink);box16(g,x+1,y+1,w-2,h-2,c)}
function line16(g,x,y,u,v,c,s=1){const n=Math.max(Math.abs(u-x),Math.abs(v-y),1);g.fillStyle=c;for(let k=0;k<=n;k++)g.fillRect(Math.round(x+(u-x)*k/n),Math.round(y+(v-y)*k/n),s,s)}
function oval16(g,x,y,a,b,c){g.fillStyle=c;for(let j=-b;j<=b;j++){const r=Math.round(a*Math.sqrt(Math.max(0,1-(j/(b+.4))**2)));g.fillRect(x-r,y+j,2*r+1,1)}}
// Altı günün ortak işareti: aynı yıldız sandıkta, afişte ve sahne fonunda.
const starRows16=['0001000','0011100','1111111','0111110','0011100','0110110','0100010']
function star16(g,x,y,s,c){g.fillStyle=c;starRows16.forEach((r,j)=>[...r].forEach((v,i)=>{if(v==='1')g.fillRect(Math.round(x+(i-3.5)*s),Math.round(y+(j-3.5)*s),Math.ceil(s),Math.ceil(s))}))}
function crate16(g,x,y,open=false){
 frame16(g,x,y,17,14,'#b3703f');box16(g,x+1,y+1,15,2,'#e0a05e');box16(g,x+1,y+11,15,2,'#8a4a35')
 box16(g,x+1,y+1,2,12,'#8a4a35');box16(g,x+14,y+1,2,12,'#8a4a35')
 if(open){box16(g,x+2,y-1,13,4,C16.ink);box16(g,x+3,y,11,3,'#6b49a8');box16(g,x+5,y-2,3,3,'#c79bf0');box16(g,x+10,y-2,2,3,C16.gold);line16(g,x+15,y-1,x+19,y-8,'#8a4a35',2)}
 else{box16(g,x+4,y+3,9,8,'#ffe9bd');star16(g,x+8.5,y+7.5,1,'#6b3fa8')}
}
function cratePic16(){if(!cratePic16.u){const [c,g]=sheet16(17,14);crate16(g,0,0);cratePic16.u=c.toDataURL()}return cratePic16.u}
function stackPic16(n){const k='s'+n;if(!stackPic16[k]){const [c,g]=sheet16(40,34);oval16(g,20,31,19,2,'#19284255');if(n>1)crate16(g,20,18);if(n>0)crate16(g,3,18);if(n>2)crate16(g,11,5);stackPic16[k]=c.toDataURL()}return stackPic16[k]}
function window16(g,x,y,w=8,h=8){frame16(g,x,y,w,h,C16.teal);box16(g,x+1,y+1,w-2,(h-2)>>1,C16.glass);box16(g,x+(w>>1),y+1,1,h-2,C16.wood)}
const glow16=[]
function house16(g,x,base,w,floors,tone,o={}){
 const [hi,lo]=ROOF16[tone%6],wall=o.wall||['#ffe6ba','#ffd7b0','#fff0cf','#f2d3c0'][(x+w)%4],fh=13,wh=floors*fh+3,top=base-wh,rh=o.rh||15,gw=Math.min(w-6,22)
 oval16(g,x+w/2|0,base,w/2+4|0,3,C16.shade)
 frame16(g,x+2,top-2,w-4,wh+2,wall);box16(g,x+3,top,4,wh-1,'#c18261');box16(g,x+3,base-3,w-6,2,lo)
 // Çatı: solda alın, sağda çizgili yüzey.
 const cx=x+gw/2
 if(o.chimney!==false){box16(g,x+w-9,top-rh-5,6,10,C16.wood);box16(g,x+w-8,top-rh-2,4,7,'#b26a48');box16(g,x+w-10,top-rh-6,8,3,C16.wood);box16(g,x+w-9,top-rh-5,6,1,C16.stone)}
 for(let j=0;j<=rh;j++){
  const a=Math.round(j*(gw/2+1)/rh),y=top-rh+j,right=x+w-3+Math.round(j*4/rh)
  box16(g,cx-a-2,y,right-cx+a+3,1,C16.ink)
  box16(g,cx-a,y,2*a,1,wall);if(a>2){box16(g,cx-a,y,2,1,hi);box16(g,cx+a-2,y,2,1,hi)}
  box16(g,cx+a,y,right-cx-a-1,1,j<2?C16.ink:j%4<2?lo:hi)
 }
 box16(g,x-2,top,w+5,2,C16.ink);frame16(g,cx-3,top-8,6,6,C16.glass,C16.wood)
 for(let f=0;f<floors;f++){
  const y=base-(f+1)*fh
  for(let wx=x+9;wx<x+w-9;wx+=11){if(f===0&&wx<x+20&&!o.noDoor)continue;window16(g,wx,y);glow16.push([wx+4,y+4])}
  if(f===0&&!o.noDoor){frame16(g,x+9,base-11,8,11,'#814643',C16.wood);box16(g,x+11,base-9,4,4,'#69d8cc')}
  if(f&&(o.balcony??(x+f)%2)){box16(g,x+8,y+8,w-14,1,C16.ink);for(let k=x+8;k<x+w-6;k+=3)box16(g,k,y+8,1,4,C16.ink);for(let k=x+9;k<x+w-8;k+=4)box16(g,k,y+6,2,2,['#ff578c','#ffc441','#2fa36c'][k%3])}
 }
 box16(g,x+w-7,base-4,5,4,'#1e8765');box16(g,x+w-6,base-5,2,2,'#ff99a0')
}
function tree16(g,x,y,c=0){
 const [a,b,d]=[['#31ad7e','#248572','#185967'],['#ff99a0','#e36ea2','#b54877'],['#ffae4a','#ef6444','#b43c4c']][c]
 oval16(g,x+2,y,11,2,C16.shade);box16(g,x-1,y-7,3,8,C16.wood);box16(g,x,y-7,1,7,'#a85a37')
 oval16(g,x-5,y-11,7,5,d);oval16(g,x+5,y-11,7,5,d);oval16(g,x-5,y-12,6,4,b);oval16(g,x+5,y-12,6,4,b);oval16(g,x,y-18,7,6,d);oval16(g,x,y-19,7,5,b);oval16(g,x-1,y-21,5,3,a)
}
function lamp16(g,x,y){box16(g,x-1,y-15,2,15,C16.wood);frame16(g,x-3,y-20,7,7,C16.gold);box16(g,x-1,y-18,3,3,'#fffbe7');box16(g,x-2,y-1,5,2,C16.ink);glow16.push([x,y-16])}
// Deniz rengi derinliğe göre sıralı; komşu adanın toprağının üstüne hiçbir şey boyanmaz.
function islet16(g,rank,cx,cy,rx,ry,seed=1,cliff=11){
 // Kıyıya yaklaşık uzaklık: içeride eksi, denizde artı piksel
 const far=(x,y)=>{const u=x-cx,v=y-cy,a=Math.atan2(v,u),n=1+.035*Math.sin(a*5+seed)+.025*Math.sin(a*11+seed*3),q=((Math.abs(u)/rx)**2.5+(Math.abs(v)/ry)**2.5)**.4/n;return Math.hypot(u,v)*(1-1/Math.max(q,.02))}
 for(let y=cy-ry-32;y<cy+ry+cliff+32;y++)for(let x=cx-rx-36;x<cx+rx+36;x++){
  if(x<0||y<0||x>1279||y>767)continue
  const at=y*1280+x,old=rank[at];if(old>3)continue
  const f=far(x,y),k=far(x,y-cliff),front=y>cy&&f>0&&k<=0,d=y>cy?Math.min(f,k):f
  let c,r=9
  if(f<=0){const e=-f;c=e<1.5?'#ffbe66':e<4?C16.sand:e<6?C16.dark:e<8?C16.mid:((x*7+y*13)%97===0?'#b6dc62':(Math.sin(x/9+seed)+Math.sin(y/7))>.9?C16.grass2:C16.grass)}
  else if(front)c=k>-2?C16.sand:((x+seed*5)/6|0)%2?'#ba7152':'#8e4f46'
  else{r=d<1.6?5:d<3.4?4:d<8?3:d<15?2:d<23?1:0;if(r<=old)continue;c=SEA16[r]}
  rank[at]=r;box16(g,x,y,1,1,c)
 }
}
const quarters16=[ // Yürünen adaların arasındaki boş denizde, suyla ayrılmış mahalleler
 {c:[78,50,62,25,3],h:[[26,56,28,2,1],[52,48,26,3,4],[76,46,30,2,2],[104,54,26,3,5],[38,72,30,1,3],[84,72,34,2,0]],t:[[21,64,0],[72,74,1],[128,66,0]]},
 {c:[573,52,66,25,5],h:[[518,54,28,2,0],[545,47,26,3,3],[570,45,32,2,5],[601,53,26,3,1],[530,74,32,1,2],[573,74,30,2,4]],t:[[566,76,2],[614,74,0],[512,66,1]]},
 {c:[52,336,40,15,2],h:[[22,342,30,1,1],[56,345,30,1,2]],t:[[17,346,0]],fish:1},
 {c:[574,328,40,16,7],h:[[543,333,26,3,4],[568,330,26,2,1],[590,337,24,3,2]],t:[[540,341,0]]},
 {c:[812,446,122,48,4],h:[[716,424,30,2,3],[744,412,28,3,0],[771,406,32,2,5],[803,404,28,4,1],[831,407,32,2,4],[864,413,28,3,2],[892,425,30,2,0],
  [712,462,32,1,1],[746,454,30,2,2],[778,450,30,3,4],[826,450,34,2,3],[862,456,30,2,5],
  [736,486,34,1,0],[774,482,30,2,1],[822,484,32,1,2],[858,482,30,2,4]],t:[[704,446,0],[813,452,1],[900,462,0],[728,488,2],[812,487,0],[896,476,1]],steps:1}
]
function fishing16(g,x,y){ // Ağ, varil ve şamandıra
 box16(g,x,y-13,2,14,C16.wood);box16(g,x+20,y-13,2,14,C16.wood);box16(g,x,y-13,22,2,C16.plank2)
 for(let j=0;j<9;j+=2)for(let i=(j/2)%2;i<18;i+=2)box16(g,x+2+i,y-11+j,1,1,'#d9f0df');box16(g,x+5,y-2,3,3,'#ff578c');box16(g,x+13,y-3,3,3,C16.gold)
}
function barrel16(g,x,y){frame16(g,x,y-11,9,11,'#a85a37');box16(g,x+1,y-9,7,1,C16.gold);box16(g,x+1,y-4,7,1,C16.gold);box16(g,x+2,y-10,2,8,'#d78850')}
function bank16(g,atlas){
 for(let y=405;y>=374;y--){const r=Math.ceil((y-374)*2.2)+3;g.drawImage(atlas,188-r,y,2*r+1,1,188-r,y-31,2*r+1,1)}
 frame16(g,117,375,143,32,'#dda87c');box16(g,118,376,141,3,'#fff1c3');box16(g,118,379,141,1,'#554565')
 for(let k=0;k<7;k++){const x=121+k*21
  if(k===3)continue
  frame16(g,x,382,12,23,'#31869c');box16(g,x,382,2,2,'#dda87c');box16(g,x+10,382,2,2,'#dda87c');box16(g,x+2,384,3,19,'#69d8cc');box16(g,x+1,392,10,1,C16.gold);glow16.push([x+6,393])}
 for(let k=0;k<8;k++){const x=k<4?117+k*21-1:115+k*21-1;frame16(g,x-1,380,6,26,'#fff1c3',C16.wood);box16(g,x+3,381,1,24,'#c58569')}
 oval16(g,188,392,13,13,C16.ink);oval16(g,188,392,11,11,C16.gold);oval16(g,188,392,9,9,'#fffbe7')
 for(const [a,b] of [[188,384],[188,399],[180,392],[195,392]])box16(g,a,b,1,2,C16.ink)
 box16(g,117,405,143,2,C16.ink)
 ;[[156,474,64],[151,477,74],[146,480,84]].forEach(([x,y,w])=>{box16(g,x,y,w,3,'#ded7cc');box16(g,x,y,w,1,'#fffbe7');box16(g,x,y+2,w,1,'#8f86a0')})
 box16(g,177,468,23,6,C16.ink)
}
function yard16(g,i){ // Sahne arkası servis avlusu
 box16(g,846,58,74,46,'#c9b89c');for(let y=58;y<104;y+=8)for(let x=846+(y%16?0:6);x<918;x+=12)box16(g,x,y,1,8,'#ab9880');for(let y=58;y<104;y+=8)box16(g,846,y,74,1,'#ab9880')
 for(let x=846;x<920;x+=6){box16(g,x,52,2,8,C16.wood);box16(g,x,54,6,1,C16.plank);box16(g,x,57,6,1,C16.plank)}
 box16(g,846,102,74,2,C16.wood);box16(g,846,100,74,2,'#ded7cc');box16(g,846,104,74,2,C16.shade)
 frame16(g,850,62,26,18,'#6a7694');box16(g,851,63,24,3,'#a9b7cf');frame16(g,853,67,10,10,C16.ink);frame16(g,865,67,8,5,'#354366');box16(g,866,74,2,2,'#70ffe0');box16(g,870,74,2,2,C16.gold)
 if(i>=1){const n=[0,5,4,3,2,1][i],open=i>=2;[[881,66],[899,66],[890,84],[872,86],[854,86]].slice(0,n).forEach(([x,y],k)=>crate16(g,x,y,open&&k<3))}
 if(i>=3)for(const k of [0,1]){box16(g,863,80+k*2,58,1,C16.ink);box16(g,863+k*3,80,1,18-k*4,C16.ink)}
}
function mast16(g,x,y,lit){for(let k=0;k<62;k+=8){line16(g,x+1,y-k,x+8,y-k-7,'#7b86ad');line16(g,x+8,y-k,x+1,y-k-7,'#7b86ad')}box16(g,x,y-64,2,65,C16.steel);box16(g,x+8,y-64,2,65,C16.steel);frame16(g,x-3,y-72,16,9,'#354366');for(const k of [0,1,2])box16(g,x-1+k*5,y-70,3,5,lit?['#70ffe0','#ffdf69','#ff98bb'][k]:'#8f86a0');frame16(g,x-3,y-2,16,5,'#54618d')}
function poster16(g,x,y,c){frame16(g,x,y,11,16,c);box16(g,x+1,y+12,9,3,'#fff1c3');star16(g,x+5.5,y+6.5,1,'#fff1c3');box16(g,x+3,y-2,1,2,C16.ink);box16(g,x+7,y-2,1,2,C16.ink)}
function deck16(g){ // Kazançsız bir ses masası; etkileşimi yok
 oval16(g,1028,290,20,2,C16.shade);frame16(g,1010,264,36,5,'#795bbb');for(const x of [1011,1043])box16(g,x,268,2,20,C16.ink);frame16(g,1013,276,30,12,'#354366');for(let k=0;k<8;k++){box16(g,1016+k*3,279,1,5,'#8eadd2');box16(g,1016+k*3,279+(k*5)%4,1,2,flags16[k%4])}
}
const tall16=[] // [x,y,w,h,taban] oyuncu arkasına geçince saydam gösterilecek çatılar
const base16={}
function ground16(){ // Komşu adaların deniz/kara maskesi
 if(base16.rank)return base16.rank
 const [c,g]=sheet16(1280,768);box16(g,0,0,1280,768,SEA16[0]);g.drawImage(art9('isle5'),0,0,640,384);g.drawImage(art9('east9'),544,0,578,384);g.drawImage(art9('atlas73'),0,0,1280,768)
 const d=g.getImageData(0,0,1280,768).data,rank=new Uint8Array(1280*768),ids=new Map(SEA16.map((v,k)=>[parseInt(v.slice(1),16),k]))
 for(let k=0;k<rank.length;k++){const v=d[k*4]*65536+d[k*4+1]*256+d[k*4+2];rank[k]=ids.has(v)?ids.get(v):d[k*4]<110&&d[k*4+2]>195&&d[k*4+1]>130?0:9}
 base16.pic=c;return base16.rank=rank
}
function paintWorld16(i){
 const [c,g]=sheet16(1280,768),rank=ground16().slice();rank16=rank;glow16.length=0;tall16.length=0
 for(const q of quarters16){
  islet16(g,rank,...q.c)
  if(q.steps){for(const [y,a,b] of [[432,700,926],[468,706,922]]){for(let x=a;x<b;x++){box16(g,x,y,1,6,(x>>2)%2?'#c9b89c':'#ab9880');box16(g,x,y,1,1,'#fff1c3');box16(g,x,y+6,1,1,C16.wood)}for(let k=0;k<4;k++)box16(g,806,y-1+k*2,14,1,k%2?'#8f86a0':'#fffbe7')}}
  for(const [x,y,w,f,t] of q.h.slice().sort((a,b)=>a[1]-b[1]))house16(g,x,y,w,f,t)
  for(const [x,y,k] of q.t)tree16(g,x,y,k)
  if(q.fish){fishing16(g,86-34,351);for(const y of [347,351])box16(g,82,y,22,3,C16.plank);box16(g,88,349,2,8,C16.wood);box16(g,99,349,2,8,C16.wood)}
 }
 // Liman arkasındaki dar sokak: farklı çatı çizgileri
 const row=[[268,398,30,2,5],[346,397,30,2,1],[377,397,26,3,3],[404,398,32,2,0],[437,399,27,3,2],[465,400,30,2,4]]
 for(const [x,y,w,f,t] of row){house16(g,x,y,w,f,t);tall16.push([x-2,y-f*13-22,w+6,f*13+22,y])}
 bank16(g,art9('atlas73'))
 // Balıkçı barınağı, fıçılar, halatlar
 house16(g,534,572,32,1,1,{wall:'#c18261',noDoor:true});box16(g,541,560,14,11,C16.ink);fishing16(g,567,571);barrel16(g,524,571);tall16.push([532,536,38,36,572])
 for(const [x,y] of [[176,652],[308,652],[438,652]]){oval16(g,x+4,y,4,2,C16.wood);oval16(g,x+4,y-1,3,1,'#f7cd98')}
 for(const x of [174,202,306,334,436,464])for(const y of [612,640]){box16(g,x-1,y,4,8,C16.wood);box16(g,x-1,y-1,4,3,C16.cream)}
 // Doğu surlarının uçları: iki kıyının birleşimini kapatan taş kuleler
 for(const [y,h] of [[62,34],[352,34]]){for(const [a,b] of [[826,3],[833,6],[848,4],[854,1]])oval16(g,a,y-b+2,6,4,'#8f86a0');frame16(g,830,y-h,18,h,'#c9b89c');for(let j=4;j<h;j+=6)for(let k=(j%12?0:4);k<16;k+=8)box16(g,831+k,y-h+j,6,1,'#8f86a0');for(let k=0;k<3;k++)frame16(g,829+k*7,y-h-4,6,6,'#ded7cc');frame16(g,836,y-h+9,6,9,C16.ink)}
 yard16(g,i)
 // Çarşı ayrıntıları
 for(const [x,y] of [[357,431],[383,431],[417,437],[446,437]]){for(let k=0;k<5;k++)box16(g,x+k*3,y,2,2,['#ff578c','#ffc441','#2fa36c'][k%3]);box16(g,x-1,y+2,16,2,'#8a4a35')}
 frame16(g,419,455,11,11,'#69d8cc');box16(g,422,458,4,6,'#c1487f');box16(g,423,456,2,2,'#ffd39b')
 for(const [x,y] of [[352,474],[408,476],[470,476],[521,476],[263,84],[298,84],[344,84],[379,84]]){box16(g,x,y-4,6,4,'#b26a48');box16(g,x,y-7,6,4,'#1e8765');box16(g,x+1+x%3,y-8,2,2,'#ff99a0')}
 tall16.push([350,403,66,68,469],[410,409,62,65,471],[467,420,62,54,471],[541,378,46,114,489],[505,478,60,50,526],[82,490,66,56,544])
 // Teknik bölge: kablo kanalı, klima ve havalandırma
 if(i>=3){for(const [x,y,w,h] of [[513,189,3,9],[513,196,46,3]]){box16(g,x,y,w,h,'#54618d');for(let k=0;k<Math.max(w,h);k+=6)box16(g,x+(w>h?k:0),y+(w>h?0:k),w>h?2:3,w>h?3:2,C16.gold)}
  for(const x of [484,531]){frame16(g,x,174,13,13,'#a9b7cf');frame16(g,x+2,176,9,9,C16.ink)}}
 // Gün 3'ten sonra yıldız afişleri
 if(i>=2)for(const [x,y,k] of [[287,164,0],[343,164,1],[306,86,2],[322,86,0],[139,454,1],[250,454,2]])poster16(g,x,y,['#795bbb','#c1487f','#2b89a6'][k])
 if(i>=3){mast16(g,909,103,true);mast16(g,1141,103,true)}
 deck16(g)
 for(const [a,b] of [[928,992],[1066,1128]])for(let x=a;x<b;x+=10){box16(g,x,174,1,8,C16.steel);box16(g,x+9,174,1,8,C16.steel);box16(g,x,174,10,1,'#dbe7f5');box16(g,x,178,10,1,C16.steel)}
 return c
}
let rank16=null
const worlds16=new Map()
function worldPic16(i){if(!worlds16.has(i)){worlds16.clear();worlds16.set(i,paintWorld16(i))}return worlds16.get(i)}
// Konser alanının altı hâli. Sayı oyuncunun gününden gelir, başarıdan değil.
function stage16(i){
 const [c,g]=sheet16(240,185)
 if(i<3){
  box16(g,12,24,226,132,C16.grass);for(let k=0;k<90;k++)box16(g,14+k*53%222,26+k*37%126,2,1,k%3?C16.grass2:C16.mid);for(const [x,y,a] of [[60,60,18],[170,52,22],[120,96,20]])oval16(g,x,y,a,a*.6|0,C16.grass2)
  for(const [x,y,k] of [[40,54,0],[74,46,1],[110,48,0],[150,46,2],[186,50,0],[216,56,1]])tree16(g,x,y,k)
  // Ahşap platform
  oval16(g,124,152,108,4,C16.shade);frame16(g,18,112,212,40,'#d78850');for(let y=117;y<136;y+=5){box16(g,19,y,210,1,C16.wood);box16(g,19,y+1,210,1,C16.lit)};box16(g,18,136,212,16,C16.ink);for(let x=22;x<228;x+=17){box16(g,x,139,13,11,'#543357');line16(g,x,149,x+12,139,'#795bbb')}
  for(let k=0;k<5;k++)box16(g,92-k*3,151+k*2,64+k*6,2,k%2?C16.ink:'#99527f')
  // Boş taşıyıcı iskelet
  const post=x=>{box16(g,x,38,2,76,C16.steel);box16(g,x+9,38,2,76,C16.steel);for(let y=38;y<112;y+=9){line16(g,x+2,y,x+8,y+8,'#7b86ad');line16(g,x+8,y,x+2,y+8,'#7b86ad')}frame16(g,x-2,111,15,5,'#54618d')}
  for(const x of [20,217])post(x)
  if(i>0){post(118);box16(g,18,34,212,2,C16.steel);box16(g,18,43,212,2,C16.steel);for(let x=20;x<226;x+=9){line16(g,x,36,x+8,42,'#7b86ad')}}
  else{box16(g,58,106,130,2,C16.steel);box16(g,58,113,130,2,C16.steel);for(let x=60;x<186;x+=9)line16(g,x,108,x+7,112,'#7b86ad')} // çatı kirişi yerde bekliyor
  if(i===0)for(let k=0;k<4;k++){frame16(g,146+k*9,119-k%2,8,14,['#795bbb','#c1487f'][k%2]);box16(g,147+k*9,124,6,2,C16.cream);box16(g,149+k*9,120,1,11,C16.ink)} // katlı afişler
  if(i>=1)for(let k=0;k<(i===1?5:9);k++){const x=33+(k<5?k*8:176-(k-5)*8-4);box16(g,x,45,8,i===1?20:62,k%2?'#634aa7':'#795bbb');box16(g,x+6,45,2,i===1?20:62,'#483867')}
  if(i===2){for(const [x,y] of [[84,97],[104,99],[134,98]])crate16(g,x,y,true);for(let k=0;k<11;k++)star16(g,30+k*19,50,.9,k%2?C16.gold:'#c79bf0');for(const p of [0,195]){box16(g,p+4,156,37,24,'#4a2a43');for(let j=0;j<16;j++)box16(g,p+22-j*1.4,143+j,j*2.8+2,1,(j>>1)%2?'#fff2bb':'#ef5652');box16(g,p+6,159,6,20,'#fff2bb');box16(g,p+33,159,6,20,'#fff2bb')}}
 }else{
  // 4. gün: örtülü yıldız. 5. ve 6. gün: açılmış yıldız.
  if(i===3){frame16(g,101,14,48,24,'#634aa7');for(let k=0;k<6;k++)box16(g,106+k*8,15,2,22,'#483867');box16(g,100,24,50,2,C16.gold)}
  else{star16(g,124.5,23,7.4,C16.ink);star16(g,124.5,23,6.2,C16.gold);star16(g,124.5,23,4.2,'#795bbb');star16(g,124.5,23,2,'#fff1c3')}
  for(let k=0;k<11;k++)star16(g,26+k*20,43,.8,k%2?C16.gold:'#c79bf0')
  for(const x of [18,218]){box16(g,x,153,14,5,C16.ink)}
  line16(g,2,120,14,148,C16.ink);line16(g,14,148,40,155,C16.ink)
 }
 return c
}
const venuePics16={}
function venuePic16(i){return venuePics16[i]??=stage16(i).toDataURL()}
venue11=i=>'<img alt="" aria-hidden="true" class="setup11" src="'+venuePic16(i)+'">'
const ready16=Promise.all(['isle5','east9','atlas73','sail0','sail1','sail2'].map(k=>art9(k).decode().catch(()=>{}))).then(()=>true)
