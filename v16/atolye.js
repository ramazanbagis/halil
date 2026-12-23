// ================= V18 · Çalışan ekip =================
// Sahneler yalnızca kayıtlı görevi okur. Süre, puan ve rastgelelik dizisine dokunmaz.
const tuvaller18={}
// Aynı tuval ekran yenilense de korunur; ekip her tıklamada baştan yürümez.
function koy18(host,ad,boy,ciz){
 const s=tuvaller18[ad]??=(()=>{const [cv,g]=sheet16(8,8);cv.className='tuval18';cv.setAttribute('aria-hidden','true');return {cv,g,son:0}})()
 s.ciz=ciz;s.cv.style.height=boy+'px';host.append(s.cv)
 if(s.on)return s;s.on=true
 const tur=ms=>{
  if(!s.cv.isConnected){s.on=false;return}
  const calm=reduced();if(calm)setTimeout(()=>requestAnimationFrame(tur),220);else requestAnimationFrame(tur)
  if(ms-s.son<29&&!calm)return
  const dt=Math.min(.06,(ms-s.son)/1000);s.son=ms
  const w=s.cv.clientWidth,h=s.cv.clientHeight;if(!w||!h)return
  if(s.cv.width!==w||s.cv.height!==h){s.cv.width=w;s.cv.height=h}
  const k=h/100,g=s.g;g.setTransform(k,0,0,k,0,0);g.imageSmoothingEnabled=false;s.ciz(g,calm?null:ms/1000,w/k,calm?9:dt)
 }
 requestAnimationFrame(tur);return s
}
function yazi18(g,s,x,y,c='#fff8dd',b=5.4,yer='center'){g.font='700 '+b+'px "Trebuchet MS",sans-serif';g.textAlign=yer;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)}
function cubuk18(g,x,y,w,q,c,h=5){box16(g,x-1,y-1,w+2,h+2,C16.ink);box16(g,x,y,w,h,'#4b4f74');g.fillStyle=c;g.fillRect(x,y,w*Math.max(0,Math.min(1,q)),h);g.fillStyle='#ffffff55';g.fillRect(x,y,w*Math.max(0,Math.min(1,q)),1)}
const renk18=['#ffa860','#64e5c1','#aba4ff'],kisaIs18=['A1 → B5','Sepet','Ödeme','Çift tık','QR','İptal']
const ofis18={gun:-1,p:[],kosu:null}
function ofisArka18(g,W,t,n){
 box16(g,0,0,W+1,48,'#544a86');for(let x=0;x<W;x+=22)box16(g,x,0,1,48,'#4b417a')
 box16(g,0,44,W+1,4,'#322a57');box16(g,0,48,W+1,53,'#c98e62')
 for(let y=48,j=0;y<101;y+=9,j++){box16(g,0,y,W+1,1,'#a8693f');for(let x=j%2*24;x<W;x+=48)box16(g,x,y,1,9,'#b67a50')}
 // Pencereler: dışarıda deniz ve flamalar
 for(let k=0;k<n+1;k++){const x=W*k/n;if(x<18||x>W-18)continue;frame16(g,x-19,8,38,25,'#bfeaf2');box16(g,x-18,23,36,9,'#39bfca');box16(g,x-18,29,36,3,'#86cf57');const q=t==null?0:(t*3+k*9)%44;box16(g,x-18+Math.min(33,q),13,Math.min(3,Math.max(0,36-q)),2,'#fff');box16(g,x,9,1,23,C16.wood);box16(g,x-20,33,40,2,C16.plank)}
 box16(g,W/2-46,82,92,18,'#8d4f73');box16(g,W/2-44,84,88,16,'#a8628a')
}
// durum(k) → {masa, v, max, seg:[[saat,renk]], ad, uyari, tamam}
function atolye18(host,durum,boy=230){
 if(ofis18.gun!==B.i||ofis18.oyun!==B){ofis18.gun=B.i;ofis18.oyun=B;ofis18.p=[];ofis18.kosu=null}
 const ekip=workers55();if(ofis18.kim!==manager+mask64()){ofis18.kim=manager+mask64();hazirla17()}
 koy18(host,'ofis',boy,(g,t,W,dt)=>{
  const n=ekip.length;ofisArka18(g,W,t,n)
  const kos=ofis18.kosu;if(kos){kos.q=t==null?1:Math.min(1,(kos.q||0)+dt/kos.sure)}
  const sira=[]
  ekip.forEach((ad,k)=>{
   const X=(k+.5)/n*W,d=durum(k,kos),yer=[W/2+[-30,30,56][k],90]
   const p=ofis18.p[k]??={x:yer[0],y:yer[1],yol:[],hedef:'biz',v:0,way:0,ac:0}
   const hedef=d.masa?'masa':'biz'
   if(p.W!==W){p.W=W;p.yol=[];if(p.hedef==='masa'){p.x=X;p.y=67}else{p.x=yer[0];p.y=yer[1]}}
   if(hedef!==p.hedef){p.hedef=hedef;const yan=X-36;p.yol=hedef==='masa'?[[yan,86],[yan,67],[X,67]]:[[yan,67],[yan,86],yer]}
   if(t==null&&p.yol.length){[p.x,p.y]=p.yol.at(-1);p.yol=[]}
   let yol=dt*88;p.yuru=p.yol.length>0
   while(p.yol.length&&yol>0){const [a,b]=p.yol[0],u=Math.hypot(a-p.x,b-p.y);if(u<=yol){p.x=a;p.y=b;yol-=u;p.yol.shift()}else{p.sol=a<p.x;p.x+=(a-p.x)*yol/u;p.y+=(b-p.y)*yol/u;yol=0}}
   p.way=p.yuru?p.way+dt*60:0
   const masada=p.hedef==='masa'&&!p.yol.length;p.ac=masada?Math.min(1,p.ac+dt*1.6):Math.max(0,p.ac-dt*2)
   const v=d.v||0;if(kos||v<p.v)p.v=v;else if(masada)p.v=Math.min(v,p.v+dt*3.2) // çubuk, masaya oturunca dolar
   sira.push({p,d,X,k,masada})
  })
  const kim=({p,d,k,masada})=>kisi17(g,k+1,p.x,p.y+(masada?1:0),t,{way:p.yuru?p.way:0,left:p.yuru&&p.sol,note:!p.yuru&&!masada&&!d.uyari,hand:!p.yuru&&d.uyari,talk:!p.yuru&&d.uyari})
  sira.filter(a=>a.p.y<72).forEach(kim)
  for(const {X,p,masada} of sira){
   masa17(g,X,80,66);const on=p.ac>.6
   ekran17(g,X+11,49,20,14,on?'#173d52':'#20233c')
   if(on){for(let j=0;j<4;j++){const u=t==null?12:(t*9+j*5)%16;box16(g,X+13,52+j*2.6,2+(j===3?u:6+j*5%9),1.3,j%2?C16.gold:'#70ffe0')}box16(g,X+10,64,22,1,'#70ffe066')}else box16(g,X+28,60,1,1,p.ac>0?'#70ffb8':'#ff8b56')
   box16(g,X-13,66,17,3,C16.ink);box16(g,X-12,66,15,2,'#d5d9ee');if(masada&&t!=null&&Math.sin(t*17+X)>0)box16(g,X-9+Math.floor(t*11)%3*4,65,3,2,'#ffd39b')
   box16(g,X-27,62,6,5,'#fffbe7');box16(g,X-21,63,2,3,'#fffbe7')
  }
  const oyuncuY=95;sira.filter(a=>a.p.y>=72).forEach(kim)
  kisi17(g,-1,W/2,oyuncuY,t)
  for(const {p,d,X,masada} of sira){
   const x=p.x
   if(d.uyari&&!p.yuru){box16(g,x-5,p.y-51,10,12,C16.ink);box16(g,x-4,p.y-50,8,10,C16.gold);box16(g,x-1,p.y-48,2,4,C16.ink);box16(g,x-1,p.y-43,2,2,C16.ink);continue}
   if(!d.max||!masada)continue
   const w=52,y=26;box16(g,X-w/2-3,y-8,w+6,17,'#252444e6')
   yazi18(g,d.ad||'',X-w/2,y-3.6,'#fff8dd',5,'left');yazi18(g,d.tamam&&p.v>=(d.v||0)-.01?'✓':d.yan||'',X+w/2,y-3.6,'#ffe089',5,'right')
   if(d.seg){let s=0;box16(g,X-w/2-1,y,w+2,7,C16.ink);box16(g,X-w/2,y+1,w,5,'#4b4f74');for(const [h,c] of d.seg){const a=Math.min(h,Math.max(0,p.v-s));g.fillStyle=c;g.fillRect(X-w/2+w*s/d.max,y+1,w*a/d.max,5);s+=h;box16(g,X-w/2+w*s/d.max-.5,y+1,1,5,C16.ink)}}
   else cubuk18(g,X-w/2,y+1,w,p.v/d.max,'#64e5c1')
  }
  if(kos&&kos.q>=1&&!kos.bitti&&sira.every(a=>!a.p.yuru&&(a.p.hedef===(a.d.masa?'masa':'biz')))){kos.bitti=true;kos.son?.()}
 })
}
// ---------- 1. gün: verilen iş anında masaya gider ----------
function planEkip18(k){
 const w=B.task,ids=order10.filter(i=>w.assign[i]===k),h=hours55(k),max=cap71()
 return {masa:ids.length>0,v:h,max:Math.max(max,h),seg:ids.map(i=>[w.rates[i>>1],renk18[i>>1]]),ad:ids.length?kisaIs18[ids.at(-1)]:'',yan:h+'/'+max+' sa.'}
}
// ---------- 2. gün: dört iş gerçekten işler, uzayan iş kapımıza gelir ----------
function izleEkip18(k,kos){
 const w=B.task,ad=workers55()[k],m=w.monitor
 if(!m){const ids=w.picks.filter(i=>(w.people||runbook[0].people)[i]===ad);return {masa:ids.length>0,v:0,max:ids.length?1:0,ad:ids.length?ids.length+' iş hazır':''}}
 const rows=timeline58(w,m.rows.concat(w.follow||[])).filter(r=>r.name===ad)
 const son=w.paused?w.paused.at:1e3,saat=kos?kos.bas+(kos.bit-kos.bas)*kos.q:son
 const top=sum(rows.map(r=>r.h)),v=sum(rows.map(r=>Math.max(0,Math.min(r.h,saat-r.start))))
 const simdi=rows.find(r=>saat>=r.start&&saat<r.end)
 const dert=!!w.paused&&w.paused.first.name===ad&&(!kos||kos.q>=1)
 return {masa:!dert&&rows.length>0,uyari:dert,v,max:top,seg:rows.map(r=>[r.h,renk18[blockSlots()[r.block-1]]]),ad:simdi?kisaIs18[simdi.block-1]:'Bitti',yan:kos&&kos.q<1?hour18(saat):'',tamam:v>=top-.01}
}
const hour18=h=>{const v=9+h;return String(Math.floor(v)).padStart(2,'0')+'.'+String(Math.floor(v%1*4)*15).padStart(2,'0')}
function kosu18(bas,bit,kapat){
 const sec=document.querySelector('.st55');if(!sec||reduced()||bit<=bas)return
 const kos=ofis18.kosu={bas,bit,q:0,sure:Math.min(5.2,Math.max(1.6,(bit-bas)*.62)),kapat}
 kos.son=()=>{if(ofis18.kosu===kos)ofis18.kosu=null;perdele18(false)}
 perdele18(!!kapat)
}
// İş sürerken kararlar bekler; "Geç" düğmesi beklemeyi bitirir.
function perdele18(on){
 const sec=document.querySelector('.gorev18');if(!sec)return
 sec.classList.toggle('kosu18',on)
 sec.querySelectorAll('.aside55,.govde18').forEach(e=>e.inert=on)
 sec.querySelector('.gec18')?.remove()
 if(on)sec.querySelector('.sahne18')?.insertAdjacentHTML('beforeend','<button type="button" class="gec18" onclick="ofis18.kosu&&(ofis18.kosu.q=1)">Sona geç</button>')
}
const paraAdim18=moneyStep56
moneyStep56=function(faz){
 const w=B.task,ilk=!w.monitor,once=w.follow?.length||0
 paraAdim18(faz);if(B.task!==w||!w.monitor)return
 const rows=timeline58(w,w.monitor.rows.concat(w.follow||[]))
 if(ilk)kosu18(0,w.paused?w.paused.at:Math.max(...rows.map(r=>r.end)),true)
 else if((w.follow?.length||0)>once)kosu18(rows.at(-1).start,w.paused?w.paused.at:rows.at(-1).end,true)
}
const karar18=handle57
handle57=function(k){
 const w=B.task,p=w.paused;karar18(k)
 if(p&&!w.paused&&w.monitor)kosu18(p.at,Math.max(...timeline58(w,w.monitor.rows.concat(w.follow||[])).map(r=>r.end)),false)
}
// ---------- 3. gün: Duru kayıtları getirir, Can düzeltmeyi bitirince sürümü teslim eder ----------
function giseEkip18(k){
 const w=B.task,t=w.pc
 if(!t)return k===1?{masa:false,uyari:true}:{masa:true,v:1,max:3,ad:k?'Destek':'Bekliyor'}
 return k===0?{masa:false,uyari:true}:{masa:true,v:3,max:3,ad:'Kayıtlar',tamam:true}
}
