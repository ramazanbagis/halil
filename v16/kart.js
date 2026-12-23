// ---------- Açılış kartpostalı ve üç final ----------
// Haritanın gerçek birleşimi: açılış, oyun ve final aynı mekânı gösterir.
function full16(i){
 const [c,g]=sheet16(1280,768),pic=worldPic16(i)
 g.drawImage(base16.pic,0,0)
 g.drawImage(stage16(i),904,27);g.drawImage(pic,0,0);return c
}
const cut16=new Map()
function figure16(g,id,x,y,o={}){ // o: yürüme yolu, yön, zıplama
 if(!cut16.has(id))cut16.set(id,steps16of(face11(id).match(/src="([^"]+)"/)[1]).map(u=>{const im=new Image();im.src=u;return im}))
 const im=cut16.get(id)[o.way?1+Math.floor(o.way/4.2)%2:0];if(!im.naturalWidth)return
 box16(g,x-7,y-1,14,2,'#19284255');g.save();g.translate(Math.round(x*2)/2,Math.round((y-(o.up||0))*2)/2);if(o.left)g.scale(-1,1);g.drawImage(im,-8.5,-24,17,24);g.restore()
 if(o.crate)crate16(g,x-8,y-17)
}
const ease16=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
function beam16(g,x,y,u,v,w,c,a){g.save();g.globalCompositeOperation='lighter';for(let k=0;k<4;k++){g.globalAlpha=a*(1-k*.2);g.fillStyle=c;const r=w*(1-k*.22);g.beginPath();g.moveTo(x-1,y);g.lineTo(x+2,y);g.lineTo(u+r,v);g.lineTo(u-r,v);g.fill()}g.restore()}
function stageShow16(host,w,h,draw,fps=30){
 const [cv,g]=sheet16(w,h);cv.className='pixels9 card16';cv.setAttribute('aria-hidden','true');host.append(cv)
 let start=null,prev=-1e3
 const tick=ms=>{
  if(!cv.isConnected)return
  start??=ms;const calm=reduced();if(!calm)requestAnimationFrame(tick)
  if(ms-prev<1000/fps-4&&!calm)return
  prev=ms;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);draw(g,calm?null:(ms-start)/1000)
  if(calm&&!cv.dataset.still){cv.dataset.still='1';setTimeout(()=>requestAnimationFrame(tick),250)} // simgeler çözülünce tek sabit kare
 }
 requestAnimationFrame(tick);return cv
}
function postcard16(host,first){
 ready16.then(()=>{
  if(!host.isConnected||host.querySelector('.back16'))return
  const bg=full16(3);bg.className='back16';bg.setAttribute('aria-hidden','true');host.append(bg)
  const strings=[[139,420,303,384],[258,468,343,468],[303,384,337,384],[303,350,337,350],[293,162,349,162],[210,142,293,162],[349,162,428,142],[312,92,328,92]]
  stageShow16(host,2560,1536,(g,now)=>{
   const t=now==null?6.6:now+(first?0:9),still=now==null
   g.setTransform(2,0,0,2,0,0);view16=[0,0,1280,768]
   live16(g,t,10.2,3)
   // 0–2 sn: tekne iskeleye kıvrılarak yanaşır, martı suyun üstünden geçer.
   const q=ease16(t/3.4),bx=q*302-48,by=738-Math.sin(q*Math.PI*.5)*118
   if(!still&&t<4.6)for(let k=1;k<16;k++){const p=ease16((t-k*.11)/3.4),x=p*302-48,y=738-Math.sin(p*Math.PI*.5)*118;g.globalAlpha=Math.max(0,.8-k/18)*Math.min(1,(4.6-t));box16(g,x-38-k,y+20-k*.5,8,1,'#edffff');box16(g,x-38-k,y+24+k*.5,8,1,'#a5f5d4')}
   g.globalAlpha=1;for(const [x,y,k] of [[126,618,0],[514,600,2],[643,396,1]])sail16(g,x,y,t+k,k,false)
   sail16(g,bx,by,t,1,false)
   if(t<4)gull16(g,40+t*190,560-Math.sin(t*1.1)*70,t,1)
   // 2–5 sn: görevli sandığı karşılar, tentenin gölgesi oynar, flamalar limandan meydana açılır.
   const walk=ease16((t-1.2)/2),back=ease16((t-4.4)/3),wx=322,wy=560+walk*58-back*74
   figure16(g,13,wx,wy,{way:(walk>0&&walk<1)||(back>0&&back<1)?t*24:0,crate:t>4.1,left:walk<1||t<4.1})
   if(t>3.4&&t<=4.1)crate16(g,284+(t-3.4)*42,606)
   const sway=Math.sin(t*.9)*3;for(const [x,w] of [[356,48],[415,48]]){g.globalAlpha=.2;box16(g,x+4+sway,468,w,4,C16.ink);g.globalAlpha=1}
   const grow=Math.max(0,(t-2)/2.6)*strings.length
   strings.forEach(([a,b,c,d],j)=>{const f=Math.min(1,grow-j);if(f>.08)bunting16(g,a,b,a+(c-a)*f,b+(d-b)*f,t,j)})
   // 5–8 sn: sahne ekibi iki ışığı sırayla dener; iki izleyici kısa süre döner.
   const l=ease16(t-5)*(1-ease16(t-6.4)*.6),r=ease16(t-6.4)*(1-ease16(t-7.8)*.6),idle=t>8?.4+.12*Math.sin(t*.5):1
   if(l>.02)beam16(g,914,38,985,176,24,'#7efbe0',.22*l*idle);if(r>.02)beam16(g,1146,38,1072,176,24,'#ff98cf',.22*r*idle)
   const see=t>5.2&&t<8.6
   figure16(g,22,980,226,{left:!see,up:see&&t<5.6?1:0});figure16(g,27,1000,228,{left:see&&t<7})
   figure16(g,8,944,196,{left:t>6.4});figure16(g,1,1112,196,{left:t<6.4||t>9})
   for(const [id,x,y,v] of [[0,250,196,5],[20,392,488,-4],[24,170,520,4],[31,700,197,6]]){const f=(t*Math.abs(v)*.9)%80,d=f<40?f:80-f;figure16(g,id,x+d*Math.sign(v),y,{way:still?0:t*9,left:(f<40)!==(v>0)})}
  },24)
 })
}
const introOld16=intro9
intro9=function(){
 const seen=sessionStorage9();introOld16()
 const el=document.querySelector('.splash66'),v=el?.querySelector('.vista66');if(!v)return
 v.classList.add('vista16');postcard16(v,!seen)
 setTimeout(()=>{try{sessionStorage.setItem('intro9','1')}catch{}},8000)
}
// Üç final aynı kadrajda. Metin, puan ve karar mevcut ekranlardan gelir.
function finale16(host,mode){
 ready16.then(()=>{
  if(!host.isConnected)return
  const bg=full16(5),Z=4,ox=mode===1?806:822,oy=26
  const seats=Array.from({length:44},(_,i)=>[934+i%11*17+(Math.floor(i/11)%2)*8,212+Math.floor(i/11)*15,18+i%16])
  const lamps=[[878,100],[912,100],[1147,104],[1181,104],[843,150],[843,240],[950,276],[995,276],[1040,276],[1085,276]]
  stageShow16(host,1600,900,(g,now)=>{
   const still=now==null,t=still?7:now
   g.setTransform(Z,0,0,Z,-ox*Z,-oy*Z);g.drawImage(bg,0,0);view16=[ox-10,oy-10,ox+410,oy+235]
   box16(g,ox,oy,402,227,mode===2?'rgba(35,32,92,.34)':'rgba(24,20,78,.46)')
   const open=mode===0||mode===1
   for(const y of [151,242]){for(const s of [-13,13]){frame16(g,834,y+s-8,9,15,'#28697b');box16(g,836,y+s-5,5,3,open?'#70ffb8':'#ffcf5c')}if(mode===2||(mode===1&&y===242))for(let k=0;k<5;k++)box16(g,837,y-9+k*4,3,4,k%2?'#fffbe7':'#d8584e')}
   if(mode!==2)for(let k=0;k<(mode?3:6);k++){const x=940+k*(mode?88:35),s=Math.sin(t*.55+k*1.3)*(mode?22:42);beam16(g,x,64,x+s,222,mode?16:22,flags16[k%4],mode?.13:.17)}
   // Sahnedekiler
   if(mode!==2)[[16,985],[6,1028],[10,1072]].forEach(([id,x],k)=>figure16(g,id,x,174,{up:still?0:Math.abs(Math.sin(t*2.6+k))*2}))
   if(mode===0){
    // Işık dalgası sahneden meydana doğru yayılır; tek geçiş, yanıp sönme yok.
    const r=30+ease16(t/5)*330;g.save();g.globalCompositeOperation='lighter';const w=g.createRadialGradient(1028,120,Math.max(0,r-90),1028,120,r);w.addColorStop(0,'rgba(255,190,80,.13)');w.addColorStop(.8,'rgba(255,214,120,'+.34*(1-ease16((t-4)/3))+')');w.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=w;g.beginPath();g.arc(1028,120,r,0,7);g.fill();g.restore()
    lamps.forEach(([x,y])=>{const on=ease16((r-Math.hypot(x-1028,y-120))/40);if(on){g.globalAlpha=on;box16(g,x-8,y-8,17,17,'#ffc44133');box16(g,x-3,y-3,7,7,'#ffefb2');g.globalAlpha=1}})
    seats.forEach(([x,y,id],i)=>{const on=still?1:ease16((t-i*.05)/1.4);figure16(g,id,x-(1-on)*70,y,{way:on<1?on*70:0,up:on<1||still?0:Math.max(0,Math.sin(t*2.4+i*1.7))*2.4})})
    for(let k=0;k<34;k++){const f=((t*.09+k*.137)%1),x=ox+(k*89)%400+Math.sin(t+k)*5;box16(g,x,oy+f*225,3,2,flags16[k%4])}
   }else if(mode===1){
    // Kontrollü gruplar: ilk grup içeride, sıradakiler tek tek geçer.
    seats.slice(0,8).forEach(([x,y,id],i)=>figure16(g,id,x+34+(i%4)*14,y+(i>3?8:0),{up:still?0:Math.max(0,Math.sin(t*2.2+i*1.7))*1.8}))
    for(let k=0;k<6;k++){const go=still?(k<2?1:0):ease16((t-1.5-k*2.6)/4),x=822-k*13+ (k?go*(112+k*24):go*112),y=154+go*(k%2?52:66);figure16(g,26+k,Math.min(x,962),y,{way:go>0&&go<1?go*190:0})}
    figure16(g,13,850,176,{});figure16(g,8,850,136,{})
    for(let x=930;x<1120;x+=10){box16(g,x,239,1,9,C16.steel);box16(g,x,239,10,1,'#dbe7f5');box16(g,x,243,10,1,C16.steel)}
    lamps.slice(0,6).forEach(([x,y])=>{box16(g,x-7,y-7,15,15,'#ffc4412a');box16(g,x-3,y-3,7,7,'#ffefb2')})
   }else{
    // Erteleme: ekip çalışmayı sürdürür, sahne iş ışıkları açıktır.
    for(const [x,u] of [[950,985],[1106,1070]]){beam16(g,x,70,u,206,46,'#ffd58a',.2)}
    g.save();g.globalCompositeOperation='lighter';box16(g,924,64,208,114,'rgba(255,206,130,.10)');g.restore()
    const p=(t*.075)%1,f=p<.5?p*2:2-p*2,x=905+f*150
    figure16(g,8,x,200,{way:still?0:t*11,left:p>=.5,crate:p<.5});figure16(g,1,1072,202,{left:true});figure16(g,5,1092,203,{left:true})
    for(let k=0;k<=26;k++){const q=k/26;box16(g,1078+q*44,196+Math.sin(q*Math.PI)*8,2,1,C16.ink)}
    figure16(g,0,1010,232,{});figure16(g,2,1030,233,{left:true});box16(g,1016,216,9,11,C16.wood);box16(g,1017,217,7,9,'#fffbe7');for(let k=0;k<3;k++)box16(g,1018,219+k*2,5,1,'#54618d')
    figure16(g,3,946,236,{left:true});frame16(g,926,224,14,9,'#354366');box16(g,928,226,10,5,'#70ffe0')
    lamps.slice(0,4).forEach(([a,b])=>box16(g,a-3,b-3,7,7,'#ffefb2'))
    frame16(g,1052,186,10,3,'#ffcf5c');for(const a of [1053,1059])box16(g,a,189,1,9,C16.ink)
   }
   for(let k=0;k<10;k++){const a=k/10*2*Math.PI-Math.PI/2,r=k%2?11:24;if(still||(Math.floor(t*1.6)+k)%5<(mode===2?1:3))box16(g,1028+Math.cos(a)*r-1,50+Math.sin(a)*r-1,3,3,'#fffbe7')}
  },30)
 })
}
const paintAll16=paint9
paint9=function(host,mode,stop){return typeof mode==='number'?finale16(host,mode):paintAll16(host,mode,stop)}
