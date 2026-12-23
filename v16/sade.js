// ================= V18 · Sade arayüz =================
// Ekranda tek görev kalır. Teknik bilgi silinmez: "Ayrıntı" ve "Dosyam" altında durur, gün bitince açılır.
const yaz18=(dizi,yeni)=>yeni.forEach((v,i)=>v.forEach((s,k)=>{if(s)dizi[i][k]=s}))
yaz18(chats69,[
 ['Can eski sürümü açabiliyor, geçerli bilet de bende. İşleri sen dağıtır mısın?'],
 ['Bütçeyi şimdiden soruyorlar. Birkaç iş bitince dünkü tahmine bakalım.'],
 ['Can sepeti düzelttiğini söylüyor. İki gişeyi yan yana açtım, deneyelim.'],
 ['Sunuculardan birinin hattı daha yavaş. Önce hatları eşitleyelim.'],
 ['Herkes satış saatini soruyor. Gişe o kalabalığı kaldırır mı?'],
 ['Ece sahnede bekliyor. Satıştan önce son bir prova yapalım.']])
yaz18(jobs67,[
 ['Koltuk değişimini Can inceleyecek. İlk işi ona ver.','Kalan işleri plan masasında dağıt.'],
 ['İlk çalışacak işi saatte seç.','Üç iş daha seç, sonra ekibi izle.'],
 ['Deneme gişesinde koltuğu değiştir. Ne oluyor, görelim.','Kayıtları aç. Hatalı olanı Can’a gönder.'],
 ['İki hattın gecikmesini eşitle.','Kabloları tak, kuyruğu izle.'],
 ['Önce hangi grubu deneyeceğimizi seç.','İkinci grubu da kapıya gönder.'],
 ['İlk grubu mikserden hazırla.','Kalabalığı izle, sonra Ece’ye dön.']])
yaz18(talks55,[
 ['Can teknik kayıtları inceler, ben ödeme ve girişi denerim.','Bugün planla, yarın ölçelim.'],
 ['Dört iş bitince yalnız onların harcamasını karşılaştır.','Kalan para yeter mi, birlikte bakalım.'],
 ['Doğrudan B5 seçilen sepeti de aç. Can ikisini karşılaştırsın.','Yalnız tekrarladığın hataları bana gönder.'],
 ['İki kişiden biri bekliyor mu, ona bakıyoruz.','Kanalın etkisini iki sonuçtan anlarsın.'],
 ['Normal saatle açılış anını karşılaştır.','Ölçmeden önce iki grubu ve süre sınırını kaydet.'],
 ['Kuyruk uzarsa hızlı modülü tak, ikisini de tekrarla.','B5’e aynı anda iki alıcıyı henüz denemedik. Hız bunu göstermez.']])
const sahne18=(m)=>{const d=document.createElement('div');d.className='sahne18';m.append(d);return d}
const adlar18=a=>a.map(j=>job55[j]).join(' ve ')
// [konuşan, başlık, tek cümle]
function gorev18(uyari){
 const i=B.i,w=B.task
 if(i===0){
  const n=w.sel;if(uyari)return [2,'Bir dakika',uyari]
  if(n<0||w.assign.every(a=>a>=0))return [2,'Vardiya hazır',!w.slot10?'Son iş kaçta bitiyor? Toplantıyı o saate koy.':!w.focus71?'Yarın önce hangi riske bakalım?':'Ekibin toplam ücretini yaz.']
  return [2,job55[n]+' · '+w.rates[n>>1]+' saat',reasons10[n]+' Bu işi kime verelim?']
 }
 if(i===1){
  const m=w.monitor
  if(!m){const need=priorityNeed71(),kal=4-w.picks.length;return [0,'Dört iş seç · '+w.picks.length+'/4',need.length?'Dünkü önceliğimiz: '+adlar18(need)+'.':kal?kal+' iş daha seç.':w.schedule?.some(a=>a.hours>max55())?'Vardiya taştı. Bir işi diğer çalışana devret.':'Hazırız. Ekibi çalıştır.']}
  if(w.paused){const p=w.paused.first;return [staff.findIndex(s=>s[0]===p.name),'Bir sorun var','Sepet kontrolü uzadı, bir saat daha lazım. Ne yapalım?']}
  if(!w.revise)return [0,'Planla karşılaştır','Bu dört iş plandan kaç TL fazla tuttu?']
  if(!w.revision)return [0,'Kalan para','Kalan '+trNum(m.base-m.actualCost-sum(w.follow.map(a=>a.observed*m.unit)))+' TL, kalan işin planı '+trNum(m.leftCost-sum(w.follow.map(a=>a.hours*m.unit)))+' TL. Şimdi ne yapalım?']
  return [0,'Bütçe talebi','Harcanan '+trNum(w.revision.spent)+' + kalan '+trNum(w.revision.left)+' = '+trNum(w.revision.total)+' TL. Bütçemiz '+trNum(m.base)+' TL’ydi.']
 }
 if(i===2){
  if(runbook[1].pendingSeat&&!w.adjustment)return [0,'Yeni ölçüm geldi','Yalnız aradaki farkı yönetimden iste.']
  const t=w.pc;if(!w.openLog||!t)return [2,'Kayıtlar hazır','Her kayıt hata değil. Hangileri gerçek, birlikte bakalım.']
  const h=t.order?.[t.p],s=t.s
  if(!h)return [1,'Hepsi denendi','Düzeltmeler çalışıyor. Günlüğü kaydet.']
  if(h.fix&&!t.installed)return [1,'Yeni sürüm hazır','Düzeltmeyi bitirdim. Kurup aynı adımları tekrar dener misin?']
  if(h.fix)return [1,'Düzeltmeyi dene',s.result?'Beklediğimiz sonuç mu? Günlüğe ekle.':bugs55[h.k][2][s.log.length]+'.']
  if(s.result&&s.control)return [2,'Karşılaştır',s.pinned?.length===2?'Kural bozulduysa Can’a gönder.':'Hata varsa kanıt kartlarını seç. Yoksa dosyayı kapat.']
  return [2,'Aynısını yap',s.result?'Şimdi diğer işlemi de çalıştır.':bugs55[h.k][2][s.log.length]+'.']
 }
 if(i===3){
  if(w.comparing)return [3,'İki fişi karşılaştır',w.pins?.length===2&&w.pins[1]?'Satış günü kaç sunucu açık olsun?':'Bekleyen müşteriyi gösteren iki fişi seç.']
  const t=target55(),c=w.tune;if(!t)return [3,'Dört deney tamam','Fişleri karşılaştıralım.']
  const eksik=[[1,1],[1,2],[2,1],[2,2]].filter(([n,k])=>!w.pairs.some(x=>x.requests===n&&x.channels===k)),ok=c.network===40&&eksik.some(([n,k])=>n===c.users&&k===c.channels)
  return [3,'Kabloları tak · '+w.pairs.length+'/4',ok?'Bağlantı hazır. Sence biri bekler mi?':c.network!==40?'Hattı 40 ms’ye döndür, yalnız kanal değişsin.':'Sıradaki deney: '+eksik[0][0]+' müşteri, '+eksik[0][1]+' sunucu.']
 }
 if(i===4)return [3,'Kapıya grup gönder',w.loads.filter(Boolean).length<2?'Normal saat ve açılış gruplarını sırayla gönder.':'Son müşteri en fazla 3 saniye beklesin. Bunu milisaniye yaz.']
 if(w.ready)return [0,'Satış kararı',['Hangi kanıtlara dayanıyoruz? Açık riski de ekle.','Kapıyı nasıl açalım?','Bu karar için önlemini kur.','Kararını bir cümleyle anlat.'][adimSatis18()]]
 if(runbook[4].setting[0]===1&&!w.expanded)return [3,'Ön prova',w.qualifying?'Açılış grubu sınırı aştı. İkinci sunucuyu aç.':'Önce tek sunucuyla deneyelim.']
 const t=target55(),c=w.tune
 if(w.samples?.length===2&&!w.improved)return [3,'Kuyruk uzadı','60 kişi üç saniyeyi aştı. Daha hızlı bir modül tak.']
 if(!t)return [3,'Prova bitti','Ölçümler hazır. Raporu Ece’ye götür.']
 return [3,'Sahne provası · '+(w.samples.length+w.repeat.length)+'/4',c.users===t[0]&&c.channels===2&&c.network===40?t[0]+' kişi kapıda. Son kişi 3 saniyede geçer mi?':'Sıradaki grup '+t[0]+' kişi. 2 sunucu ve 40 ms hat kullan.']
}
let satis18=null
function adimSatis18(){
 const w=B.task,son=![0,15,60].every(k=>w.evidence.includes(k))?0:!releases[w.releaseChoice]?1:!validPolicy60(w)?2:3
 if(satis18?.w!==w||satis18.son!==son)satis18={w,son,k:son};return satis18.k
}
function satisGit18(k){adimSatis18();if(k<=satis18.son){satis18.k=k;sale56()}}
// Bir öğe grubunu kapalı bir çekmeceye taşır.
function cekmece18(host,ad,els,cls=''){
 els=[...new Set(els)].filter(e=>e&&!e.closest('.cep18'));if(!els.length)return null
 const d=document.createElement('details');d.className='cep18 '+cls;d.innerHTML='<summary>'+ad+'</summary><div></div>';d.lastChild.append(...els);host.append(d);return d
}
function ustBar18(sec){
 const bar=sec.querySelector('.bar55'),sag=bar.querySelector('.row55')
 const d=cekmece18(bar,'Dosyam',[bar.querySelector('.badge64'),bar.querySelector('.mini59'),sag.querySelector('[onclick="issues55()"]'),...document.querySelectorAll('#tools .nav61,#tools .notebook63')],'dosya18')
 if(d)bar.insertBefore(d,sag)
}
const ekranKur18=st55
st55=function(inner,side,room=false){
 ekranKur18(inner,side,room)
 const sec=document.querySelector('.st55');ustBar18(sec)
 if(room){
  sec.classList.add('oda18');const a=sec.querySelector('.aside55')
  cekmece18(a,'Ofis',[...a.querySelectorAll(':scope>.light,.words67,#roomGuide67>small')]);return
 }
 if(masa18&&B.phase==='mission')duzen18(sec)
}
let uyari18='',masa18=false
function duzen18(sec){
 const m=sec.querySelector('.main55'),a=sec.querySelector('.aside55'),i=B.i,w=B.task,q=s=>[...m.querySelectorAll(s)],y=s=>[...a.querySelectorAll(s)]
 sec.classList.add('gorev18','gun18_'+i)
 const govde=document.createElement('div');govde.className='govde18';govde.append(...m.childNodes);m.append(govde)
 // Tek konuşan, tek cümle
 const uyar=q('.impact76');q('.lead70').forEach(e=>e.remove())
 const [kim,bas,soz]=gorev18(uyari18);m.insertAdjacentHTML('afterbegin',lead70(bas,soz,kim));m.firstChild.classList.add('soz18')
 if(uyari18)m.firstChild.classList.add('warn70')
 m.firstChild.after(...uyar)
 const sahne=ciz=>{const d=sahne18(m);govde.before(d);ciz(d);return d}
 const gizli=[...q('.eyeline,h2'),...y(':scope>h2,:scope>.cue,:scope>small,:scope>p')]
 if(i===0){
  sahne(d=>atolye18(d,planEkip18,innerWidth<700?170:210));gizli.push(...q('.rules71'),...y('.brief10,.compare10,[onclick="reset10()"]'))
  if(!w.assign.every(k=>k>=0))a.classList.add('bos18')
  else if(!uyari18&&Math.max(...loads10(w))<=cap71())gizli.push(...q('.board70')) // altı iş yerinde: sıradaki soru öne çıkar
 }
 if(i===1){
  sahne(d=>atolye18(d,izleEkip18,innerWidth<700?170:210));gizli.push(...q('.calendar56,.pad55,.tag55,.hint56,.govde18>small,.govde18>p,.govde18>b,.staff56:disabled'),...y(':scope>b'))
  if(w.monitor&&w.revise)gizli.push(...q('.table56'))
  if(!w.monitor&&w.schedule?.some(x=>x.hours>max55()))gizli.splice(0,gizli.length,...gizli.filter(e=>!e.matches('.calendar56')))
 }
 if(i===2){
  const t=w.pc,h=t?.order?.[t.p],liste=!w.openLog&&w.adjustment!==undefined||!w.openLog&&!runbook[1].pendingSeat,kur=h?.fix&&!t.installed,bitti=t?.order&&t.p>=t.order.length
  if(liste||kur){sahne(d=>atolye18(d,giseEkip18,innerWidth<700?170:220));gizli.push(...q('.pad55,.tag55'),...y('.pad55'))}
  if(bitti)gizli.push(...q('.hint56'))
  gizli.push(...y('.reply56'))
 }
 if(i===3||i===4||i===5)gizli.push(...y(':scope>details'))
 if(i===3&&!w.comparing&&q('.rig70').length){const r=q('.rig70')[0];sahne(kablo18);r.remove();q('.wiring70').forEach(e=>e.remove())}
 if(i===3&&w.comparing&&!(w.pins?.length===2))y('.row55,.big').forEach(e=>e.hidden=true)
 if(i===4&&q('.bars57').length){
  sahne(iskele18);gizli.push(...q('.govde18>p'),...q('.festival76'))
  q('.bars57 button').forEach((b,k)=>{const v=trafficData57[k][2];b.querySelector('i').remove();b.querySelector('b').insertAdjacentHTML('afterend','<span class="nokta18" aria-hidden="true">'+pipe(v,()=>'<u></u>')+'</span>');b.insertAdjacentHTML('beforeend','<em>'+(w.loads.includes(v)?'Kapıda ✓':'Kapıya gönder')+'</em>')})
  if(w.loads.filter(Boolean).length<2)a.classList.add('bos18');else q('.bars57')[0].classList.add('az18')
 }
 if(i===5&&!w.ready&&q('.bench70').length){
  sahne(d=>kapi18(d));const r=q('.rig70')[0],t=target55(),c=w.tune
  if(r){q('.wiring70').forEach(e=>e.remove());r.classList.add('kapiAyar18');const ayar=[...r.querySelectorAll('.patch70,.rack70')];if(c.network===40&&c.channels===2)gizli.push(...ayar)}
  gizli.push(...q('.grid56'))
 }
 if(i===5&&w.ready&&q('.card56').length)satisEkran18(sec,m,a,sahne,gizli)
 gizli.push(...q('.extra57'))
 if([...a.children].every(e=>gizli.includes(e)||e.hidden))a.classList.add('bos18')
 cekmece18(a.classList.contains('bos18')?m:a,'Ayrıntı',gizli,'ayrinti18')
 if(ofis18.kosu&&ofis18.kosu.kapat)perdele18(true)
}
function satisEkran18(sec,m,a,sahne,gizli){
 const w=B.task,k=adimSatis18(),q=s=>[...m.querySelectorAll(s)],y=s=>[...a.querySelectorAll(s)]
 sahne(d=>{kapi18(d,true);d.insertAdjacentHTML('beforeend','<div class="tekrar18">'+[15,60].map(n=>btn('▶ '+n+' kişiyi izle','izle18('+n+')')).join('')+'</div>')})
 m.querySelector('.sahne18').insertAdjacentHTML('afterend','<nav class="adim18" aria-label="Karar adımları">'+['Kanıt','Karar','Önlem','Gerekçe'].map((s,j)=>'<button type="button" '+(j>satis18.son?'disabled':'')+' aria-current="'+(j===k?'step':'false')+'" onclick="satisGit18('+j+')">'+(j<satis18.son?'✓ ':'')+s+'</button>').join('')+'</nav>')
 gizli.push(...q('.grid56,.pad55>small,.card56>p,.gate67'),...y(':scope>small'))
 const kart=q('.pad55')[0],risk=q('.card56')[0],onlem=q('.safety60,.govde18>.hint56'),karar=y('.key55'),neden=y('label[for=reason56],#reason56,.big')
 const goster=[[kart,risk],karar,onlem,neden][k];[kart,risk,...onlem,...karar,...neden].forEach(e=>{if(e)e.hidden=!goster.includes(e)})
 if(k===0||k===2)a.classList.add('bos18')
 if(k===3){const r=w.repeat;y('#reason56')[0].after(cipler18('reason56',[...r.map(x=>x.requests+' istek '+x.elapsedMs+' ms'),'B5 iki kişiye satılabilir']))}
}
const plan18=planning55
planning55=function(uyari=''){uyari18=uyari||(B.i===0&&B.task?.assign?.length&&!B.task.assign.includes(-1)&&B.task.sel<0?assignments71():'')||'';try{plan18(uyari)}finally{uyari18=''}
 const s=$('after10')&&document.querySelector('.aside55');if(s){s.classList.toggle('saat18',!!B.task.slot10);s.classList.toggle('oncelik18',!!B.task.focus71)}}
const saat18=book10
book10=function(h){saat18(h);const s=document.querySelector('.aside55');s?.classList.toggle('saat18',!!B.task.slot10);if(B.task.slot10){const l=document.querySelector('.soz18 span');if(l)l.textContent=gorev18('')[2]}}
const perf18=perf55
perf55=function(){const once=B.task;perf18();const n=$('monitor55')?.querySelector('small');if(n&&!once.latest)n.closest('#monitor55').classList.add('sessiz18')}
// ---------- Rapor: önce kart, sonra tek cümle ----------
const cipler18=(id,dizi)=>{const d=document.createElement('div');d.className='cip18';d.innerHTML='<small>Defterinden ekle</small>'+dizi.map(s=>'<button type="button">'+esc(s)+'</button>').join('')
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=$(id);t.value=(t.value.trim()?t.value.trimEnd()+' ':'')+b.textContent+' ';t.dispatchEvent(new Event('input',{bubbles:true}));t.focus()};return d}
function bulgu18(){ // yalnızca oyuncunun kendi ölçtüğü değerler
 const i=B.i,w=B.task,m=w.monitor
 return i===0?[estimate(w).effort+' kişi-saat',trNum(estimate(w).cost)+' TL','A1 → B5']:i===1?['Plan '+m.plannedCost+' TL','Harcanan '+m.actualCost+' TL','Kalan '+w.revision.left+' TL']:i===2?['Sepette yalnız B5','Geçerli QR girişi']:i===3?[...new Set(w.comparison.map(r=>r.channels+' kanal '+r.elapsedMs+' ms'))].concat('Ağ 40 ms'):i===4?['15 istek','60 istek','3000 ms']:[]
}
const rapor18=edit57
edit57=function(msg=''){
 rapor18(msg)
 const sec=document.querySelector('.st55'),a=sec?.querySelector('.aside55'),alan=$('reason57');if(!alan)return
 a.classList.remove('bos18');a.querySelectorAll('[hidden]').forEach(e=>{if(!e.closest('label'))e.hidden=false})
 a.classList.add('rapor18');const et=alan.closest('label'),ipucu=document.createElement('p');ipucu.textContent=hints12[B.i]
 et.firstChild.textContent='Tek cümle yeter: ne buldun, neden önemli?';alan.rows=2
 const c=bulgu18();if(c.length)et.after(cipler18('reason57',c))
 cekmece18(a,'Ne yazmalıyım?',[ipucu,$('preview60'),a.querySelector('.sample57')],'ayrinti18')
 const sel=$('basis57'),bak=()=>a.classList.toggle('kart18',sel.value!=='');sel.addEventListener('change',bak);bak()
}
// ---------- Gün özeti: önce sonuç, isteyene teknik not ----------
const ozetEski18=recap57
recap57=function(){
 ozetEski18();const sec=document.querySelector('.st55'),m=sec.querySelector('.main55'),a=sec.querySelector('.aside55'),i=B.i
 sec.classList.add('ozet18');const iyi=iz18(i)
 const top=m.querySelector('.totals54'),dev=a.querySelector('.big'),ders=a.querySelector('.lesson12')
 const bas=document.createElement('div');bas.className='sonuc18';bas.innerHTML='<h2>'+esc(titles67[i+1])+'</h2><p>'+esc(sehirSoz18(i,iyi))+'</p>'
 const kalan=[...m.childNodes],yan=[...a.childNodes].filter(e=>e!==dev&&e!==ders&&e.nodeType===1)
 const sahne=document.createElement('div');sahne.className='sahne18 sehir18';m.prepend(sahne,bas,top);if(ders)m.append(ders);m.append(dev)
 sehirKare18(sahne,i)
 const dugme=yan.filter(e=>e.matches('button:not(.learn61)')),not=yan.filter(e=>!dugme.includes(e)&&!e.matches('h2'))
 cekmece18(m,'Bugünün teknik notları',[...kalan.filter(e=>e.nodeType===1&&e!==top&&!e.matches('.dusk67')),...not],'ayrinti18')
 cekmece18(m,'Günlük ve kanıtlar',dugme,'ayrinti18');m.querySelector('.dusk67')?.remove();a.remove()
 m.querySelectorAll('.totals54 button').forEach(b=>b.querySelector('span')?.classList.add('alt18'))
}
// Yalnızca günün görev ekranları yeniden düzenlenir; hata panosu gibi yan ekranlar olduğu gibi kalır.
for(const ad of ['planning55','cost56','cases57','settle60','ticket55','perf55','trialChannel60','pairView60','traffic57','sale56']){
 const f=window[ad];window[ad]=function(...a){const o=masa18;masa18=true;try{return f.apply(this,a)}finally{masa18=o}}
}
