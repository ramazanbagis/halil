// ================= V24 · Yaşayan şehir =================
// Yalnız çizim: konumlar saatten hesaplanır, oyun durumuna ve rastgelelik dizisine dokunmaz.
const tepe24=(t,p)=>{const q=(t%p)/p;return q<.5?q*2:2-q*2}
const kis24=(g,id,x,y,t,o={})=>{if(seen16(x,y,20))kisi17(g,100+id,x,y,t,{s:.74,...o})}
// Gidip gelen, uçlarda durup bekleyen yürüyüş
function gez24(g,id,x,u,y,hiz,t,dur=2.5,o={}){const d=Math.abs(u-x),T=d/hiz,P=2*(T+dur),q=(t+id*3.1)%P,ileri=q<T?q:q<T+dur?T:q<2*T+dur?2*T+dur-q:0,yur=q<T||q>=T+dur&&q<2*T+dur,X=x+(u-x)*ileri/T,sol=(q<T+dur)?u<x:u>x;kis24(g,id,X,y,t,{way:yur?ileri*hiz+1:0,yon:yur?1:0,left:yur&&sol,...o});return [X,yur,sol]}
function kopek24(g,x,y,t,sol,yur){if(!seen16(x,y,10))return;const s=sol?-1:1,k=yur&&Math.sin(t*14)>0?1:0;box16(g,x-6,y-1,12,2,'#1928423d');box16(g,x-5,y-7,10,5,C16.ink);box16(g,x-4,y-6,8,3,'#cd8050');box16(g,x+s*5-2,y-10,5,5,C16.ink);box16(g,x+s*5-1,y-9,3,3,'#e0a05e');box16(g,x-s*6,y-9-k,2,3,C16.ink);for(const q of [-4,2])box16(g,x+q+(k?1:0),y-3,2,3,C16.ink)}
function bisiklet24(g,x,y,t,sol,id){
 if(!seen16(x,y,20))return;const s=sol?-1:1,a=t*9
 box16(g,x-11,y-1,22,2,'#1928423d')
 for(const q of [-7,7]){for(let k=0;k<10;k++){const b=k/10*6.283;box16(g,x+q+Math.cos(b)*4,y-5+Math.sin(b)*4,1,1,C16.ink)}line16(g,x+q-Math.cos(a)*3,y-5-Math.sin(a)*3,x+q+Math.cos(a)*3,y-5+Math.sin(a)*3,'#dbe7f5')}
 line16(g,x-7*s,y-5,x-1*s,y-10,'#eb5383',1);line16(g,x-1*s,y-10,x+6*s,y-11,'#eb5383',1);line16(g,x+7*s,y-5,x+5*s,y-13,'#eb5383',1)
 const im=ciz24(kaynak24(id),1,Math.floor(a/1.6)%8);if(im){g.save();g.translate(x-s,y-5);g.scale(s*.7,.7);g.drawImage(im,-KX-11,-KY-32);g.restore()}
}
function kus24(g,x,y,t,k,u){ // u: 0 yerde, 1 uçuyor
 if(!seen16(x,y,20))return
 if(u>0){const f=Math.sin(t*16+k)>0?-2:1;box16(g,x-1,y,3,2,'#6d7896');box16(g,x-4,y+f,3,1,'#dbe7f5');box16(g,x+2,y+f,3,1,'#dbe7f5');return}
 const e=Math.sin(t*2.3+k*2.1)>.3?1:0;box16(g,x-3,y,7,1,'#19284233');box16(g,x-3,y-4,6,3,'#6d7896');box16(g,x-4,y-4,2,1,'#4a5478');box16(g,x+(e?3:2),y-(e?3:6),2,3,'#8d99bb');box16(g,x+(e?5:4),y-(e?1:5),1,1,'#ff9d4d');box16(g,x-1,y-1,1,1,'#ff9d4d')
}
const suru24=[{x:322,y:178,n:7,u:0,son:-99},{x:205,y:505,n:6,u:0,son:-99},{x:745,y:196,n:5,u:0,son:-99}]
function kuslar24(g,t){
 const m=motion63;for(const s of suru24){
  if(!seen16(s.x,s.y,90)){s.u=0;continue}
  const yakin=m?.el?.isConnected&&!m.inside&&Math.hypot(m.xy[0]+64-s.x,m.xy[1]+38-s.y)<34,vakit=(t+s.x)%31<.1
  if((yakin||vakit)&&t-s.son>7)s.son=t
  const q=t-s.son,uc=q>=0&&q<6.4
  for(let k=0;k<s.n;k++){const a=k*2.4,r=8+k*2.6,X=s.x+Math.cos(a)*r*1.5,Y=s.y+Math.sin(a)*r*.62
   if(uc){const v=Math.sin(Math.min(1,q/6.4)*Math.PI),w=q*1.6+a;kus24(g,X+Math.cos(w)*46*v+30*v,Y-52*v+Math.sin(w)*17*v,t,k,1);if(v>.2){g.globalAlpha=.25;box16(g,X+Math.cos(w)*46*v+28*v,Y+4,5,1,C16.ink);g.globalAlpha=1}}
   else kus24(g,X+Math.sin(t*.4+k)*3,Y,t,k,0)}
 }
}
function kelebek24(g,x,y,t,k){const X=x+Math.sin(t*.7+k*2)*13+Math.sin(t*2.1+k)*4,Y=y-9+Math.sin(t*1.3+k)*6;if(!seen16(X,Y))return;const f=Math.sin(t*13+k)>0;box16(g,X,Y,1,3,C16.ink);const c=['#ffcf5c','#ff98bb','#fffbe7','#8fd0ff'][k%4];box16(g,X-(f?3:2),Y-(f?1:0),f?3:2,3,c);box16(g,X+1,Y-(f?1:0),f?3:2,3,c)}
const cicek24=[[282,62],[363,62],[118,214],[505,214],[262,150],[384,150]]
function doga24(g,t,h){
 const n=gece24(h)
 if(n<.5)cicek24.forEach(([x,y],k)=>kelebek24(g,x,y,t,k))
 else cicek24.concat([[98,520],[470,510],[1090,300],[900,300]]).forEach(([x,y],k)=>{for(let j=0;j<4;j++){const X=x+Math.sin(t*.5+j*2+k)*17,Y=y-8+Math.cos(t*.37+j*3+k)*11,a=Math.max(0,Math.sin(t*1.6+j*1.9+k));if(!seen16(X,Y)||a<.1)continue;g.globalAlpha=a*n;box16(g,X-1,Y-1,4,4,'#d6ff7a55');box16(g,X,Y,2,2,'#f4ffb0');g.globalAlpha=1}})
 // Pembe ağaçlardan süzülen yapraklar
 for(const [x,y,c] of [[98,418,'#ff99a0'],[276,418,'#ff99a0'],[262,140,'#ff99a0'],[1165,215,'#ff99a0'],[1163,180,'#ffae4a'],[238,515,'#ffae4a']])if(seen16(x,y,40))for(let k=0;k<4;k++){const f=(t*.13+k*.27+x*.01)%1;g.globalAlpha=Math.min(1,(1-f)*2);box16(g,x-8+k*6+f*22+Math.sin(f*11+k)*4,y-6+f*34,2,f*9%1>.5?1:2,c);g.globalAlpha=1}
 // Rüzgâr izi
 for(let k=0;k<3;k++){const f=(t*.11+k*.34)%1,x=f*1500-120,y=120+k*170+Math.sin(f*8+k)*12;if(!seen16(x,y,40))continue;g.globalAlpha=Math.sin(f*Math.PI)*.35;for(let j=0;j<12;j++)box16(g,x+j*3,y+Math.sin(j*.5+t*2)*1.6,3,1,'#ffffff');g.globalAlpha=1}
}
function balon24(g,x,y,k,t){if(!seen16(x,y,50))return;const c=[['#ff6d6d','#fff3d9'],['#6b8cff','#ffcf5c']][k];for(let j=-14;j<=14;j++){const r=Math.round(Math.sqrt(196-j*j)*(j>6?1-(j-6)*.05:1));box16(g,x-r-1,y+j,2*r+2,1,C16.ink);for(let q=0;q<4;q++)box16(g,x-r+q*r/2,y+j,r/2+1,1,c[q%2])}line16(g,x-6,y+14,x-4,y+22,C16.ink);line16(g,x+6,y+14,x+4,y+22,C16.ink);frame16(g,x-5,y+21,11,7,'#b3703f');if(Math.sin(t*3+k)>.2)box16(g,x-1,y+15,3,4,'#ffd35f')}
function yunus24(g,x,y,t,k){const q=(t+k*5.3)%13;if(q>1.9||!seen16(x,y,50))return;const f=q/1.9,X=x+f*46,Y=y-Math.sin(f*Math.PI)*21,a=Math.cos(f*Math.PI);for(let j=-7;j<=7;j++){const w=Math.round(3.2*Math.sqrt(1-(j/8)**2));box16(g,X+j,Y-j*a*.8-w,1,w*2,'#3d6fa8');box16(g,X+j,Y-j*a*.8+w-2,1,2,'#cfe6f7')}box16(g,X-1,Y-7,3,3,'#2d5688');for(const u of [0,1])if(Math.abs(f-u)<.16)for(let j=0;j<5;j++)box16(g,x+u*46-6+j*3,y-3-j%2*4,2,2,'#edffff')}
function kayik24(g,x,y,t,id,sol){if(!seen16(x,y,30))return;const s=sol?-1:1,b=Math.sin(t*1.6+x)*1;const o=Math.sin(t*2.4);kisi17(g,100+id,x,y+1+b,t,{s:.62,yon:1,left:sol});box16(g,x-15,y-3+b,30,3,C16.ink);box16(g,x-14,y-2+b,28,3,'#b3703f');box16(g,x-12,y+1+b,24,3,C16.ink);box16(g,x-11,y+1+b,22,2,'#8a4a35');line16(g,x,y-5+b,x-s*(9+o*5),y+4+b,'#ffdf9c',1);g.globalAlpha=.7;box16(g,x-s*(20+(t*7)%9),y+3,9,1,'#edffff');g.globalAlpha=1}
function ucurtma24(g,x,y,t,c){const X=x+24+Math.sin(t*.8)*9,Y=y-48+Math.sin(t*1.7)*5;if(!seen16(X,Y,60))return;line16(g,x+4,y-13,X,Y+5,'#fffbe7aa');for(let k=-5;k<=5;k++){const r=5-Math.abs(k);box16(g,X-r,Y+k,2*r+1,1,k%3?c:'#fffbe7')}for(let k=1;k<6;k++)box16(g,X-k*2+Math.sin(t*4+k)*1.5,Y+5+k*3,2,2,flags16[k%4])}
const isaret24=(g,x,y,s,a=1,c='#2a2547')=>{if(a<=0)return;g.globalAlpha=Math.min(1,a);box16(g,x-6,y-9,13,11,C16.ink);box16(g,x-5,y-8,11,9,'#fffbe7');box16(g,x-1,y+2,3,2,'#fffbe7');g.font='900 9px "Trebuchet MS",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x+.5,y-3);g.globalAlpha=1}
function sokak24(g,t,h,i){
 const n=gece24(h),L=[]
 const ek=(y,f)=>L.push([y,f])
 // Rıhtım: bisikletli, köpek gezdiren, top oynayan çocuklar, müzisyen
 {const x=150+tepe24(t+9,34)*350,sol=(t+9)%34>17;ek(566,()=>bisiklet24(g,x,566,t,sol,20))}
 ek(557,()=>{const [X,yur,sol]=gez24(g,29,250,430,557,20,t,3.2);const kx=X+(sol?-17:17);line16(g,X+(sol?-5:5),547,kx,552,'#8a4a35');kopek24(g,kx,559,t,sol,yur)})
 {const T=2.6,q=(t%T)/T,git=Math.floor(t/T)%2,A=[404,508],B=[466,504],u=git?1-q:q,x=A[0]+(B[0]-A[0])*u,y=A[1]+(B[1]-A[1])*u-Math.sin(q*Math.PI)*15
  ek(508,()=>{kis24(g,33,A[0]-6,A[1],t,{s:.6,el:!git&&q<.25?'sevin':git&&q>.75?'kaldir':'',yon:0});kis24(g,22,B[0]+6,B[1],t,{s:.6,left:true,el:git&&q<.25?'sevin':!git&&q>.75?'kaldir':'',yon:0});if(seen16(x,y)){box16(g,x-3,A[1]-1,6,2,'#19284244');oval16(g,x,y-4,3,3,C16.ink);oval16(g,x,y-4,2,2,Math.floor(t*6)%2?'#ff6d6d':'#fffbe7')}})}
 if(h>9&&i!==2)ek(540,()=>{ // müzisyen ve dinleyenler
  const X=376,Y=536;kis24(g,24,X,Y,t,{el:'tut',hy:Math.sin(t*5)>0?1:0});if(seen16(X,Y,20)){box16(g,X-2,Y-13,12,7,C16.ink);box16(g,X-1,Y-12,6,5,'#e0a05e');box16(g,X+4,Y-11,8,2,'#8a4a35');box16(g,X+(Math.sin(t*10)>0?1:3),Y-11,2,3,'#ffd39b');frame16(g,X+14,Y-3,10,4,'#8a4a35');box16(g,X+17,Y-2,2,1,C16.gold)}
  for(let k=0;k<3;k++){const f=(t*.45+k/3)%1;if(!seen16(X,Y,40))break;g.globalAlpha=1-f;const x=X+6+Math.sin(f*7+k)*6+k*3,y=Y-24-f*24;box16(g,x,y,1,6,'#46335b');box16(g,x-2,y+5,3,2,'#46335b');box16(g,x,y,3,1,'#46335b');g.globalAlpha=1}
  ;[[21,402,543],[31,352,544]].forEach(([id,x,y],k)=>kis24(g,id,x,y,t,{left:!k,el:Math.sin(t*5+k)>0&&(t+k*3)%9<5?'sevin':'',yon:0,hy:Math.sin(t*5+k)>.4?1:0}))
 })
 // Doğu adası: seyahat eden çift, uçurtma, pankart asanlar
 ek(196,()=>{gez24(g,28,658,800,196,19,t,4);gez24(g,26,672,814,199,19,t+6.2,4)})
 ek(236,()=>{kis24(g,33,1112,228,t,{el:'kaldir',yon:0});ucurtma24(g,1112,228,t,'#ff6d6d')})
 // Meydan: buluşup selamlaşan iki kişi
 {const P=17,q=t%P,u=ease16(q/3.4),v=ease16((q-10.5)/3.4),k=u-v,yur=q<3.4||q>10.5&&q<13.9
  ek(205,()=>{const a=268+k*38,b=378-k*38;kis24(g,19,a,204,t,{way:yur?k*38+1:0,yon:yur?1:0,left:q>10.5&&yur,el:q>3.4&&q<5?'kaldir':'',talk:q>5&&q<7.6});kis24(g,34,b,204,t,{way:yur?k*38+1:0,yon:yur?1:0,left:q<=10.5||!yur,el:q>3.8&&q<5.2?'kaldir':'',talk:q>7.6&&q<10});if(q>3.6&&q<10.2&&seen16(323,180,30)){isaret24(g,a,176,q<7.4?'…':'♥',Math.min(1,(q-3.6)*3,(10.2-q)*3),q<7.4?'#2a2547':'#d8405e')}})}
 // Hazırlık ilerledikçe sokak da kalabalıklaşır
 if(i>=2)ek(150,()=>gez24(g,23,250,392,118,21,t,3))
 if(i>=3)ek(492,()=>{gez24(g,30,196,296,496,18,t,3.5,{crate:false});gez24(g,32,480,400,528,17,t,3)})
 if(i>=4)for(let k=0;k<5;k++)ek(222+k%2*9,()=>{const x=960+k*30+Math.sin(t*.3+k*2)*4;kis24(g,18+k*3%17,x,222+k%2*9,t,{el:Math.sin(t*2.6+k*1.7)>.2?'sevin':'',yon:0,left:k%2})})
 if(n>.4)ek(545,()=>{for(const [x,y] of [[222,548],[418,548]])if(seen16(x,y)){box16(g,x-3,y-3,7,3,C16.ink);const f=Math.floor(t*7+x)%3;box16(g,x-2,y-7-f,4,5+f,'#ff8b3d');box16(g,x-1,y-5-f%2,2,4,'#ffe27a')}})
 L.sort((a,b)=>a[0]-b[0]).forEach(a=>a[1]())
}
function deniz24(g,t,h){
 kayik24(g,700+tepe24(t,70)*420,600,t,30,t%70>35)
 kayik24(g,1180-tepe24(t+20,90)*300,420,t,25,(t+20)%90<45)
 sail16(g,1330-(t*6)%1500,655,t,1,false);yunus24(g,820,690,t,0);yunus24(g,1010,560,t,1);yunus24(g,560,700,t,2)
 for(const [x,y] of [[660,560],[980,470],[1235,350]])if(seen16(x,y)){const b=Math.sin(t*1.7+x)*1.5;box16(g,x-4,y+2,9,1,'#edffff99');box16(g,x-2,y-6+b,5,8,C16.ink);box16(g,x-1,y-5+b,3,3,'#ff6d6d');box16(g,x-1,y-2+b,3,3,'#fffbe7');if(gece24(h)>.3&&t%3<1.6)box16(g,x-1,y-9+b,3,3,'#ffe27a')}
}
const canliTum24=live16
live16=function(g,t,h,i=day16()){
 deniz24(g,t,h);canliTum24(g,t,h,i)
 if(reduced())return
 if(!quiet16)doga24(g,t,h);sokak24(g,t,h,i);kuslar24(g,t)
 const u=(t*4.2)%1560;balon24(g,u-120,92+Math.sin(t*.3)*7,0,t);if(i>=2)balon24(g,1420-(t*3.1+500)%1560,330+Math.sin(t*.24)*9,1,t)
}
