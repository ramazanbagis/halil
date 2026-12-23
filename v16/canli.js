// ---------- Hareketli katman: mevcut 15 kare/sn'lik şehir tuvaline çizilir ----------
const sea16={waves:null,foam:null}
function seaSpots16(i){
 if(sea16.day===i||!rank16)return sea16
 const waves=[],foam=[],alpha=rank16
 for(let i=0;i<900&&waves.length<190;i++){const x=(i*443+37)%1262+6,y=(i*177+13*i*i)%752+6;if([[-9,0],[9,0],[0,5],[0,-5],[0,0]].every(([a,b])=>alpha[Math.max(0,Math.min(767,y+b))*1280+Math.max(0,Math.min(1279,x+a))]<=1))waves.push([x,y,i%3,i*1.37%6])}
 for(let k=7;k<alpha.length;k+=41)if(alpha[k]===4)foam.push([k%1280,k/1280|0])
 return Object.assign(sea16,{day:i,waves,foam})
}
let view16=[0,0,1280,768]
function look16(cv){
 const land=$('land62');if(!land||!cv.isConnected)return
 const a=cv.getBoundingClientRect(),b=land.getBoundingClientRect(),z=a.width/1280||1
 view16=[(b.left-a.left)/z-12,(b.top-a.top)/z-12,(b.right-a.left)/z+12,(b.bottom-a.top)/z+12]
}
const seen16=(x,y,r=0)=>x+r>view16[0]&&x-r<view16[2]&&y+r>view16[1]&&y-r<view16[3]
// İp boyunca flama. t ile hafifçe salınır.
function bunting16(g,x,y,u,v,t,n=0){
 if(!seen16((x+u)/2,(y+v)/2,Math.abs(u-x)/2+8))return
 const len=Math.abs(u-x),sag=Math.min(9,len/8+2),at=k=>{const f=k/len;return y+(v-y)*f+Math.sin(f*Math.PI)*sag+Math.sin(t*1.3+f*5)*.7}
 for(let k=0;k<=len;k++)box16(g,x+k*Math.sign(u-x||1),at(k),1,1,C16.ink)
 for(let k=3,j=n;k<len-3;k+=8,j++){const X=x+k*Math.sign(u-x||1),Y=at(k)+1,w=Math.sin(t*2+k)>0?0:1;box16(g,X-2,Y,5,2,flags16[j%4]);box16(g,X-1+w*.5,Y+2,3,2,flags16[j%4]);box16(g,X+w,Y+4,1,1,flags16[j%4])}
}
function laundry16(g,x,y,u,t){if(!seen16(x,y,40))return;box16(g,x,y,u-x,1,C16.ink);for(let k=x+2,j=0;k<u-4;k+=6,j++){const s=Math.sin(t*1.7+k)>.2?1:0;box16(g,k,y+1,4,5+j%2*2,['#fffbe7','#ff99a0','#8eadd2','#ffcf5c'][j%4]);box16(g,k+s,y+6+j%2*2,3,1,'#c9b89c')}}
function fan16(g,x,y,t,on){if(!seen16(x,y,8))return;const q=on?Math.floor(t*on*7)%4:1;box16(g,x-3,y-3,7,7,'#354366');for(const [a,b] of [[[0,-3],[0,3]],[[2,-2],[-2,2]],[[3,0],[-3,0]],[[2,2],[-2,-2]]][q])line16(g,x,y,x+a,y+b,'#dbe7f5');box16(g,x,y,1,1,C16.gold)}
function smoke16(g,x,y,t){if(!seen16(x,y,25))return;for(let k=0;k<4;k++){const f=(t*.16+k/4)%1;g.globalAlpha=.55*(1-f);box16(g,x+Math.sin(f*6+x)*3+f*4,y-f*20,2+f*4,2+f*3,'#fffbe7')}g.globalAlpha=1}
function gull16(g,x,y,t,s=1,c='#fffbe7'){const f=Math.sin(t*7);box16(g,x-1,y,3,2,c);for(const k of [-1,1]){box16(g,x+k*3-1,y-(f>0?1:0),3,1,c);box16(g,x+k*5-1,y-(f>0?3:-1),3,1,'#8eadd2')}if(s)box16(g,x-2,y+13,5,1,'#19527055')}
function along16(p,f){let n=p.length-1,k=Math.min(n-1,Math.floor(f*n)),q=f*n-k;return [p[k][0]+(p[k+1][0]-p[k][0])*q,p[k][1]+(p[k+1][1]-p[k][1])*q]}
const shore16=[[30,402],[22,470],[34,552],[96,602],[190,628],[330,634],[480,622],[596,580],[634,500],[618,410],[536,368],[430,362]],shoreE16=[[668,300],[740,340],[840,352],[960,348],[1090,340],[1180,290],[1212,190],[1190,80],[1080,40]]
function garlands16(i){
 const a=[]
 if(i>=1)a.push([258,468,343,468],[303,384,337,384],[357,409,414,411],[462,412,482,424])
 if(i>=2)a.push([293,162,349,162],[312,92,328,92],[262,496,372,498])
 if(i>=3)a.push([303,350,337,350],[210,142,293,162],[349,162,428,142])
 if(i>=4)a.push([1138,108,1180,104],[752,146,790,190])
 return a
}
function sail16(g,x,y,t,k=0,wake=true){
 const im=art9('sail'+k);if(!im.naturalWidth||!seen16(x,y,60))return
 if(wake)for(let j=0;j<9;j++){const q=j*7+(t*14)%7,s=2+j;g.globalAlpha=.75*(1-j/9);box16(g,x-26-q,y+22-s*.6,6-j*.4,1,'#edffff');box16(g,x-26-q,y+24+s*.6,6-j*.4,1,'#a5f5d4')}
 g.globalAlpha=1;g.drawImage(im,Math.round(x-38),Math.round(y-34+Math.sin(t*1.8)*1.2))
}
function live16(g,t,h,i=day16()){
 const s=seaSpots16(i),calm=reduced()
 if(s.waves){
  for(const [x,y,w,d] of s.waves){if(!seen16(x,y,8))continue;const f=((t*.27+d)%1.6)/1.6;g.globalAlpha=calm?.5:Math.sin(f*Math.PI)*.85;const l=[9,4,6][w],q=calm?0:f*9-4;box16(g,x+q-l/2,y,l,1,'#bdfdfa');box16(g,x+q-l/2+3,y+2,l*.6,1,'#5dd6cc')}
  if(!quiet16)for(const [x,y] of s.foam){if(!seen16(x,y))continue;const f=Math.sin(t*1.1-x*.045+y*.06);if(f>.25){g.globalAlpha=Math.min(1,f*1.1);box16(g,x-2,y,5,1,'#edffff')}}
  g.globalAlpha=1
 }
 // Seyreden yelkenli: haritanın altında, iki dakikada bir geçer.
 sail16(g,(t*10.5)%1500-110,722,t,2)
 for(const [x,y,u,v] of [[174,641,160,622],[306,613,282,620],[336,641,360,622],[464,613,488,604]])if(seen16(x,y,30))for(let k=0;k<=12;k++)box16(g,x+(u-x)*k/12,y+(v-y)*k/12+Math.sin(k/12*Math.PI)*(4+Math.sin(t*1.9))|0,2,1,'#f7cd98')
 for(const [x,y] of [[393,349],[287,350],[1019,60],[792,363],[60,18],[626,14]])smoke16(g,x,y,t+x)
 for(const [x,y,u] of [[372,372,379],[753,432,776],[806,432,833],[868,436,892],[54,30,76]])if(u-x>10)laundry16(g,x,y,u,t)
 garlands16(i).forEach((a,j)=>bunting16(g,...a,t,j))
 // Banka saati oyunun kendi saatini gösterir.
 if(seen16(188,392)){const q=(h%12)/12*2*Math.PI,r=(h%1)*2*Math.PI;line16(g,188,392,188+Math.sin(q)*4,392-Math.cos(q)*4,C16.ink,2);line16(g,188,392,188+Math.sin(r)*7,392-Math.cos(r)*7,'#c1487f')}
 // Vantilatörler yalnızca kayda geçmiş kanal sayısına göre döner.
 const ch=runbook?.[3]?.environment?.channels||0
 fan16(g,857,71,t,1)
 if(i>=3){fan16(g,490,180,t,ch>=1?1.5:.4);fan16(g,537,180,t,ch>=2?1.5:0)}
 // Terzi vitrini düzeltir.
 if(seen16(424,460)){const q=t%23;if(q<6){const a=Math.sin(t*4)>0?1:0;box16(g,426,457,3,3,'#e7a16e');box16(g,426,460,3,5,'#795bbb');box16(g,425-a,460,2,1,'#e7a16e')}}
 if(!quiet16)for(let k=0;k<5;k++){const p=k<3?shore16:shoreE16,f=(t*.011+k*.31)%1,[x,y]=along16(p,k%2?1-f:f);if(seen16(x,y,20))gull16(g,x+Math.sin(t+k)*5,y-8+Math.sin(t*.8+k)*5,t+k)}
 if(i>=4&&seen16(1028,50,50))for(let k=0;k<10;k++){const a=k/10*2*Math.PI-Math.PI/2,r=k%2?11:24;if((Math.floor(t*1.6)+k)%5<3||calm)box16(g,1028+Math.cos(a)*r-1,50+Math.sin(a)*r-1,3,3,'#fffbe7')}
 rigs16(g,t)
}
// Gece rengi üstüne pencere ışıkları
function lights16(g,night){if(night<.05)return;for(let k=0;k<glow16.length;k++){const [x,y]=glow16[k];if((k*7)%5>2||!seen16(x,y))continue;box16(g,x-5,y-5,10,10,'rgba(255,196,65,'+.16*night+')');box16(g,x-3,y-3,6,6,'rgba(255,226,140,'+.72*night+')')}}
// Yağmurda yürüyenlerin şemsiyesi
function rain16(g){motion63?.crew16?.forEach((a,k)=>{if(a.cat||k%2||!seen16(a.x+64,a.y+38))return;const x=a.x+64,y=a.y+38;box16(g,x+6,y-24,1,13,'#46335b');box16(g,x-8,y-24,19,3,flags16[k%4]);box16(g,x-5,y-27,13,3,flags16[k%4])})}
let quiet16=false
const pace16={n:0,at:0,bad:0}
function frame16tick(cv,ms){
 if(pace16.n++%6===0)look16(cv)
 // Kare aralığı uzarsa önce köpük ve martılar azalır; görev ve metinler etkilenmez.
 const d=ms-pace16.at;pace16.at=ms;if(d>0&&d<900){pace16.bad=pace16.bad*.95+(d>120?1:0)*.05;if(pace16.bad>.5)quiet16=true;else if(pace16.bad<.1)quiet16=false}
}
// ---------- Haritaya yerleştirme ----------
function mount16(host){
 ready16.then(()=>{
  if(!host.isConnected||host.querySelector('#still16'))return
  const pic=worldPic16(day16());pic.id='still16';pic.setAttribute('aria-hidden','true')
  host.querySelector('.islands73')?.after(pic);sea16.day=-1
  const map=$('mini11')?.firstElementChild
  if(map&&!map.querySelector('canvas')){const [c,g]=sheet16(256,154);g.drawImage(pic,0,0,256,154);c.className='minis16';map.querySelector('img:nth-of-type(3)').after(c)}
 })
}
const paintOld16=paint9
paint9=function(host,mode,stop){if(mode==='city')mount16(host);return paintOld16(host,mode,stop)}
const worldOld16=world73
world73=function(){
 let html=worldOld16().replace(/<div aria-hidden="true" class="wave73[^>]*><\/div>/g,'').replace(/<div aria-hidden="true" class="bird73.*?<\/svg><\/div>/g,'')
 const i=day16()
 if(i===5){ // Seyirci final kararını kapıda bekler.
  html=html.replace(/<div aria-hidden="true" class="crowd73".*?<\/div>/g,'')
  for(let k=0;k<8;k++)html+='<div aria-hidden="true" class="crowd73 wait16" style="'+pos62([600+k*10+(k>1?18:0),141-k%2*3])+';--d:-'+k*.7+'s">'+face11(18+k)+'</div>'
 }
 const prop=(x,y,n,w=40)=>'<img aria-hidden="true" alt="" class="stack16" src="'+stackPic16(n)+'" style="'+pos62([x,y])+'">'
 if(i===0)html+=prop(345,503,3)+prop(411,508,2)
 if(i===1)html+=prop(345,503,1)
 return html
}
// Çatının arkasına geçen oyuncu: yalnızca örten çatı parçası saydam gösterilir.
function cutout16([x,y,w,h]){
 const [c,g]=sheet16(w,h),[bc,bg]=sheet16(w,h);bg.drawImage(base16.pic,x,y,w,h,0,0,w,h)
 const im=bg.getImageData(0,0,w,h),d=im.data,soil=new Set(['#86cf57','#94d659','#66b94b','#52984d','#f9dc87','#ffbe66','#efc781','#ffdf9c','#d9b178','#b6dc62','#63b34b','#55ac4e','#c0e867','#ffdd8e','#459768',...SEA16].map(v=>parseInt(v.slice(1),16)))
 const todo=[];for(let k=0;k<w;k++)todo.push(k,(h-1)*w+k);for(let k=0;k<h;k++)todo.push(k*w,k*w+w-1)
 while(todo.length){const k=todo.pop();if(k<0||k>=w*h||!d[k*4+3]||!soil.has(d[k*4]*65536+d[k*4+1]*256+d[k*4+2]))continue;d[k*4+3]=0;if(k%w)todo.push(k-1);if(k%w<w-1)todo.push(k+1);todo.push(k-w,k+w)}
 bg.putImageData(im,0,0);g.drawImage(bc,0,0);g.drawImage($('still16'),x,y,w,h,0,0,w,h);return c
}
const locateOld16=locate11
locate11=function(m){
 locateOld16(m)
 if(m.inside||!$('still16')||!base16.pic)return
 const x=m.xy[0]+64,y=m.xy[1]+38,k=tall16.findIndex(([a,b,w,h,f])=>x>a-6&&x<a+w+6&&y<f-1&&y>b+3)
 if(k===m.roof16)return
 m.roof16=k;document.querySelector('.occ16')?.remove()
 if(k<0)return
 const r=tall16[k],c=cutout16(r);c.className='occ16';c.setAttribute('aria-hidden','true')
 c.style.cssText='left:'+r[0]/6.4+'%;top:'+r[1]/3.84+'%;width:'+r[2]/6.4+'%;height:'+r[3]/3.84+'%';$('world65').append(c)
}
