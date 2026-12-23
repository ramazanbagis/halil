// ================= V18 · Mini oyunlar =================
// Kablo takmak set70, grup göndermek traffic57, ölçmek run55 çağırır. Sonuçları eski ölçüm kodu üretir.
let olcum18=null // süren ölçümün görüntüsü
const sure18=r=>B.i===3?r.elapsedMs*12:Math.max(1300,Math.min(5400,r.elapsedMs)) // 6. gün gerçek zamanlı
const ekranEski18=screen55
screen55=function(r,n){
 if(!olcum18)return ekranEski18(r,n)
 olcum18.r??=r;olcum18.t0??=performance.now()
 const ms=reduced()?r.elapsedMs:Math.min(r.elapsedMs,(performance.now()-olcum18.t0)/sure18(r)*r.elapsedMs)
 olcum18.ms=ms;paket18(r,ms)
 return '<div class="sayac18"><b>'+trNum(Math.round(ms))+' ms</b><span>'+n+' yanıt · '+(r.requests-n)+' bekleyen</span></div>'
}
const kosEski18=run55
run55=function(){if(!$('monitor55')||$('monitor55').dataset.busy)return;olcum18={};kosEski18();document.querySelector('.gorev18')?.classList.add('olcum18')}
const sonucEski18=result70
result70=function(...a){olcum18=null;return sonucEski18(...a)}
// ---------- 4. gün: sunucu odasında kablo ----------
const fis18={m:[[150,74],[150,186]],s:[[606,58],[606,140],[606,222]],sol:[[322,104],[322,156]],sag:[[438,92],[438,130],[438,168]]}
const kabloYol18=([a,b],[c,d])=>{const q=Math.max(30,Math.abs(c-a)*.45),y=Math.max(b,d)+16;return `M${a} ${b}C${a+(c>a?q:-q)} ${y} ${c-(c>a?q:-q)} ${y} ${c} ${d}`}
const bosta18=([a,b],yon)=>`M${a} ${b}c${yon*22} 4 ${yon*20} 26 ${yon*34} 30`
const uc18=([,y],on,yan)=>'<i class="'+(on?'dolu18':'')+'" style="'+yan+':4px;top:'+(y-57.2)/1.352+'%"></i>'
function kablo18(host){
 const c=B.task.tune,max=kitOn55(4)?3:2
 const kisi=[0,1].map(j=>{const on=j<c.users,to=j?(on?1:2):1
  return '<button type="button" class="fis18 musteri18 '+(on?'takili18':'')+'" data-uc="m'+j+'" style="top:'+[74,186][j]/2.6+'%" aria-pressed="'+on+'" onclick="set70(&quot;users&quot;,'+to+')">'+sprite62(j?5:3)+'<b>'+(j&&c.users>2?'+'+(c.users-1)+' müşteri':(j+1)+'. müşteri')+'</b><i></i></button>'}).join('')
 const sunucu=pipe(max,i=>{const on=i<c.channels
  return '<button type="button" class="fis18 sunucu18 '+(on?'takili18':'')+'" data-uc="s'+i+'" style="top:'+fis18.s[i][1]/2.6+'%" aria-pressed="'+on+'" onclick="set70(&quot;channels&quot;,'+(on&&i>0?i:i+1)+')"><i></i><span class="kasa18"><em></em><em></em><em></em></span><b>Sunucu '+(i+1)+'</b></button>'})
 const tel=[0,1].map(j=>'<path class="tel18 m18" d="'+(j<c.users?kabloYol18(fis18.m[j],fis18.sol[j]):bosta18(fis18.m[j],1))+'"/>').join('')+pipe(max,i=>'<path class="tel18 s18" d="'+(i<c.channels?kabloYol18(fis18.s[i],fis18.sag[i]):bosta18(fis18.s[i],-1))+'"/>')
 host.innerHTML='<div class="kablo18"><svg viewBox="0 0 760 260" preserveAspectRatio="none" aria-hidden="true">'+tel+'<path class="tel18 el18" d=""/><g class="paket18"></g></svg>'+kisi+
 '<div class="santral18"><b>DAĞITICI</b>'+pipe(2,j=>uc18(fis18.sol[j],j<c.users,'left'))+pipe(max,i=>uc18(fis18.sag[i],i<c.channels,'right'))+'<small>'+c.network+' ms hat</small></div>'+sunucu+
 '<div class="hat18" role="group" aria-label="Ağ hattı"><small>Ağ hattı</small>'+[20,40].map(n=>socket70('network',n,n+' ms',c.network===n)).join('')+'</div></div>'
 const kutu=host.firstChild,el=kutu.querySelector('.el18');let tut=null
 // Sürükleyip dağıtıcıya bırak; dokunmak ve Enter aynı işi yapar.
 kutu.onpointerdown=e=>{const b=e.target.closest('.fis18');if(!b||b.disabled||b.getAttribute('aria-pressed')==='true')return;const n=+b.dataset.uc[1];tut={b,x:e.clientX,y:e.clientY,uc:fis18[b.dataset.uc[0]][n],n};b.setPointerCapture?.(e.pointerId)}
 kutu.onpointermove=e=>{if(!tut)return;if(Math.hypot(e.clientX-tut.x,e.clientY-tut.y)>7)tut.git=true;if(!tut.git)return
  const r=kutu.getBoundingClientRect();tut.k=[(e.clientX-r.left)/r.width*760,(e.clientY-r.top)/r.height*260];el.setAttribute('d',kabloYol18(tut.uc,tut.k));kutu.classList.toggle('yakin18',tut.k[0]>290&&tut.k[0]<470)}
 kutu.onpointerup=()=>{const a=tut;tut=null;el.setAttribute('d','');kutu.classList.remove('yakin18');if(!a?.git)return
  kutu.addEventListener('click',e=>{e.stopPropagation();e.preventDefault()},{capture:true,once:true});setTimeout(()=>{if(kutu.isConnected&&a.k[0]>290&&a.k[0]<470){tone(520);a.b.onclick()}},0)}
 kutu.onpointercancel=()=>{tut=null;el.setAttribute('d','')}
}
const bezier18=([a,b],[c,d],q)=>{const p=Math.max(30,Math.abs(c-a)*.45),y=Math.max(b,d)+16,s=c>a?1:-1,u=1-q,f=(k,l,m,n)=>u*u*u*k+3*u*u*q*l+3*u*q*q*m+q*q*q*n;return [f(a,a+s*p,c-s*p,c),f(b,y,y,d)]}
// İstekler: ağdan geçer, boş sunucu yoksa dağıtıcıda bekler, işlenir, geri döner.
function paket18(r,ms){
 const g=document.querySelector('.paket18');if(!g)return
 const yarim=r.network/2;let html='',is=[]
 for(let k=0;k<Math.min(6,r.requests);k++){
  const tur=Math.floor(k/r.channels),i=k%r.channels,j=Math.min(1,k),bas=yarim+tur*r.service,son=bas+r.service
  let x,y,c='#ffcb55',ek=''
  if(ms<yarim)[x,y]=bezier18(fis18.m[j],fis18.sol[j],ms/yarim)
  else if(ms<bas){x=352+tur*18;y=130;c='#ff9a6b';ek='<text x="380" y="78">bekliyor</text>'}
  else if(ms<son){is.push(i);const q=(ms-bas)/r.service;[x,y]=q<.18?bezier18(fis18.s[i],fis18.sag[i],1-q/.18):[640,fis18.s[i][1]]}
  else{[x,y]=bezier18(fis18.m[j],fis18.sol[j],1-Math.min(1,(ms-son)/yarim));c='#7dffb2'}
  html+=ek+'<rect x="'+(x-9)+'" y="'+(y-9)+'" width="18" height="18" rx="4" fill="'+c+'"/>'
 }
 g.innerHTML=html;document.querySelectorAll('.sunucu18').forEach((e,i)=>e.classList.toggle('isliyor18',is.includes(i)))
}
// ---------- Kalabalık çizimi ----------
const yuz18=i=>118+(i*5+3)%14
function gok18(g,W,t){
 box16(g,0,0,W+1,34,'#3a3470');for(let k=0;k<26;k++)if(t==null||Math.sin(t*1.4+k*2)>-.6)box16(g,(k*67+13)%W,(k*23)%28+2,1,1,'#fff1c3')
 box16(g,0,30,W+1,6,'#2f8a6a');box16(g,0,35,W+1,66,'#86cf57');for(let k=0;k<70;k++)box16(g,(k*53)%W,37+(k*29)%62,3,1,k%3?'#94d659':'#66b94b')
 box16(g,0,46,W+1,48,'#efc781');box16(g,0,45,W+1,1,'#d9b178');box16(g,0,94,W+1,1,'#d9b178')
}
function kapilar18(g,x,ch,acik,t){
 box16(g,x-3,20,40,9,C16.ink);box16(g,x-2,21,38,7,'#c1487f');yazi18(g,'GİRİŞ',x+17,24.8,'#fff1c3',6)
 for(let i=0;i<Math.max(2,ch);i++){const y=48+i*(ch>2?16:24),on=i<ch
  box16(g,x,y-6,34,18,C16.ink);box16(g,x+1,y-5,32,16,on?'#5fa4b7':'#565a78');box16(g,x+3,y-3,17,8,'#173d52');for(let k=0;k<3;k++)box16(g,x+5,y-2+k*2.4,on&&acik?5+(t==null?4:Math.floor(t*9+k*3)%9):3,1.2,on?'#70ffe0':'#54618d')
  box16(g,x+24,y-3,6,6,on?acik?'#70ffb8':'#ffc441':'#3a3d58');yazi18(g,'K'+(i+1),x+27,y+8,'#fff8dd',4.4)}
}
// Tek kuyruk; her turda açık kanal sayısı kadar kişi geçer.
function kuyruk18(g,W,t,r,ms,o={}){
 const n=r.requests,ch=r.channels,kx=W*.6,tur=Math.max(0,(ms-r.network)/r.service),done=ms<=0?0:Math.min(n,Math.floor(tur)*ch),kay=ms<=0||done>=n?0:Math.min(1,tur%1)*ch
 const satir=n>32?4:n>16?2:1,ad=Math.min(13,(kx-16)/Math.ceil(n/satir)),sira=[]
 for(let i=done;i<n;i++){const q=Math.max(0,i-done-kay),kol=q/satir,y=satir===1?72:satir===2?62+i%2*22:55+i%4*12;sira.push([kx-12-kol*ad,y,i,0])}
 for(let i=Math.max(0,done-ch*7);i<done;i++){const once=(done-1-i)/ch+(done>=n?(ms-r.network-n/ch*r.service)/r.service:tur%1),x=kx+38+once*16;if(x<W+12&&ms>0&&(ms<r.elapsedMs||done<n))sira.push([x,60+i%ch*20,i,1])}
 sira.sort((a,b)=>a[1]-b[1])
 const gec=ms>3000
 for(const [x,y,i,cik] of sira){if(x<-8)continue;kisi17(g,yuz18(i),x,y,t,{s:n>32?.56:.7,way:t!=null&&(cik||kay>0)?t*50+i*3:0});if(gec&&!cik&&i%3===0){box16(g,x-2,y-27,5,5,C16.ink);box16(g,x-1,y-26,3,3,'#ff8b7a')}}
 kapilar18(g,kx,ch,ms>0&&done<n,t)
 return {done,n}
}
function olcer18(g,W,ms,r,done){
 const dar=W<260,x=dar?9:W*.6+52,w=dar?W*.6-22:Math.max(40,W-x-12);box16(g,x-5,3,w+10,31,'#252444')
 yazi18(g,trNum(Math.round(ms))+' ms',x,10,ms>3000?'#ff9d8a':'#ffe089',9,'left');yazi18(g,(r.requests-done)+' bekliyor',x+w,10,'#d8f4ef',5.4,'right')
 cubuk18(g,x,19,w,ms/4000,ms>3000?'#ff8b7a':'#64e5c1',5);box16(g,x+w*.75,16.5,1,10,'#fff');yazi18(g,'3 sn',x+w*.75,28.6,'#fff',4.4)
}
// ---------- 5. gün: grupları kapıya gönder ----------
const giden18=[]
function iskele18(host){
 const w=B.task
 for(let j=0;j<2;j++)if(giden18[j]?.v!==w.loads[j]||giden18[j]?.w!==w)giden18[j]={v:w.loads[j],w,t0:null}
 koy18(host,'iskele',210,(g,t,W)=>{
  gok18(g,W,t);const kx=W-48
  for(let j=0;j<2;j++){
   const y=61+j*25,a=giden18[j];box16(g,4,y-13,kx-10,1,'#c99c5f');box16(g,4,y+8,kx-10,1,'#c99c5f')
   if(!a?.v){yazi18(g,(j+1)+'. prova grubu bekleniyor',(kx-10)/2,y-2,'#7a5638',6);continue}
   a.t0??=t??0;const s=a.v>32?3:a.v>12?2:1,ad=Math.min(12,(kx-22)/Math.ceil(a.v/s)),q=t==null?99:t-a.t0
   for(let i=0;i<a.v;i++){const son=kx-10-Math.floor(i/s)*ad,x=Math.min(son,-8-i*3.4+q*150);if(x>-8)kisi17(g,yuz18(i+j*7),x,y-3+i%s*(s===3?4.6:7),t,{s:.54,way:x<son&&t!=null?t*50+i:0})}
  }
  box16(g,kx-2,20,46,9,C16.ink);box16(g,kx-1,21,44,7,'#c1487f');yazi18(g,'GİRİŞ',kx+21,24.8,'#fff1c3',6)
  for(let j=0;j<2;j++){const y=61+j*25;box16(g,kx,y-13,42,21,C16.ink);box16(g,kx+1,y-12,40,19,'#5fa4b7');box16(g,kx+4,y-9,24,12,'#173d52');yazi18(g,w.loads[j]?String(w.loads[j]):'–',kx+16,y-2.6,'#70ffe0',8);box16(g,kx+32,y-7,6,6,w.loads[j]?'#70ffb8':'#ffc441')}
 })
}
// ---------- 6. gün: kalabalık ile sistemi aynı anda izle ----------
let izle18son=null
function kapi18(host,karar=false){
 const w=B.task
 koy18(host,'kapi',karar?190:225,(g,t,W)=>{
  gok18(g,W,t);let r,ms=0
  if(olcum18?.r){r=olcum18.r;ms=olcum18.ms}
  else if(izle18son?.w===w){r=izle18son.r;ms=t==null?r.elapsedMs:Math.min(r.elapsedMs,(performance.now()-izle18son.t0)/sure18(r)*r.elapsedMs)}
  else if(karar&&[0,1,2].includes(w.releaseChoice)){ // seçilen kararın kapıdaki karşılığı
   const n=w.releaseChoice,kx=W*.6;kapilar18(g,kx,2,n<2,t)
   for(let i=0;i<30;i++){const gecer=n===0||n===1&&i<8,f=gecer&&t!=null?(t*20+i*W/(n?8:30))%W:kx-14-(i>>1)*11,y=58+i%2*22;if(f<-9||f>kx-6&&f<kx+36)continue;kisi17(g,yuz18(i),f,y+(gecer?0:4),t,{s:.66,way:gecer&&t!=null?t*20+i:0})}
   if(n){box16(g,kx-7,44,3,46,'#ef5652');for(let k=0;k<5;k++)box16(g,kx-7,46+k*9,3,4,'#fff1c3')}
   return yazi18(g,['Kapı herkese açık','Önce davetliler giriyor','Kapı kapalı, test bekleniyor'][n],W*.3,18,'#fff8dd',8)
  }else r={requests:w.tune?.users||15,channels:w.tune?.channels||2,service:w.improved?90:120,network:40,elapsedMs:0}
  const {done}=kuyruk18(g,W,t,r,ms);olcer18(g,W,ms,r,ms?done:0)
 })
}
function izle18(n){const r=B.task.repeat?.find(x=>x.requests===n);if(r){izle18son={w:B.task,r,t0:performance.now()};tone(440)}}
