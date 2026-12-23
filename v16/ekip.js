// ================= V17 · Ekiple tanışma =================
// 12 ön test sorusu, seçenekler ve cevap anahtarı D.tests içinden aynen okunur. Yanıt answerQuiz ile kaydedilir.
// Sözler nötrdür: süreç alanı adı, doğru ya da yanlış imâsı içermez.
const oda17no=[0,2,3,4,5,1]
const kapi17=[[148,195],[405,126],[492,194],[421,284],[219,284],[279,100]]
const ikili17=[[0,1],[2,null],[1,3],[3,2],[1,0],[4,null]]
const giris17=[
 [0,'Burası Plan evi. Can da burada, vardiyaları birlikte hazırlıyoruz.'],
 [2,'Hoş geldin! Ben Duru, gişeye gelenlerle ilgileniyorum.'],
 [1,'Makineler bu odada. Bora ile birlikte kuruyoruz.'],
 [3,'Yel değirmenine hoş geldin. Yoğun günleri burada konuşuyoruz.'],
 [1,'Toplantı salonu bugün bize ayrıldı. Masaya yarınki planı serdik.'],
 [4,'Ben Selin. Burada test süreçlerinin ne kadar düzenli uygulandığını değerlendiriyorum.']
]
const once17=[
 'Ekibimiz küçük ve zamanımız sınırlı. Üstelik iki farklı sürümde koltuk değişimini kontrol etmemiz gerekiyor.',
 'Tamam, defterime yazdım. Bir de vardiyanın ortasını düşünelim.',
 'Ece yazarken ben de bir şey sorayım. Bazı günler aynı testleri yeniden çalıştırıyoruz.',
 'Telefonda anlattığım müşteri az önce buradaydı. Koltuğunu A1’den B5’e almıştı.',
 'İlk deneme için sabah erkenden buradaydım. Sana o hazırlığı anlatayım.',
 'Can yazdı, sıra bende. Ben Bora, kalabalık saatlerle ilgileniyorum.',
 'Satış ekibinden tek cümlelik bir istek geldi.',
 'Bora not alırken bankadan gelen listeyi açtım. Bir sipariş dikkatimi çekti.',
 'Bora da kendi kopyasını getirdi.',
 'Can’ın kopyasının kenarına yazdım. Biz de başka ekiplerin nasıl çalıştığını konuşuyorduk.',
 'Bazen ekiplerin anlattıklarıyla elimizdeki kayıtlar birbirini tutmuyor. Sana bir örnek göstereyim.',
 'Yazdım. Bir örnek daha var.'
]
const sonra17=[
 [0,'Anladım. Bunu not ediyorum. Birazdan kendi planımızı hazırlarken tekrar üzerinden geçeceğiz.'],
 [2,'Teşekkürler. Söylediklerini müşteri kaydının yanına iliştirdim.'],
 [3,'Not aldım. Bu odaya yine geleceğiz.'],
 [2,'Tamam, bunu da listeye ekledim.'],
 [0,'Kaydettim. Son durağımız Denetim ofisi. Selin bizi bekliyor.'],
 [4,'Teşekkür ederim. İki yanıtını da dosyana koydum.']
]
const durakNo17=n=>stops14.filter(a=>a<=n).length-1
function ustBilgi17(i,n){
 const p=perde17()
 p.ust.innerHTML='<b class="tanis17">Ekiple Tanışma<span> • '+(i+1)+'/6</span><i aria-hidden="true">'+places14.map((_,k)=>'<u class="'+(k<i?'tam17':k===i?'simdi17':'')+'"></u>').join('')+'</i></b><div class="arac17"><small>'+(G.draft?'Prova · ':'')+'Ön test'+(n==null?'':' '+(n+1)+'/12')+'</small>'+btn('Çık','leave()')+'</div>'
}
function odaSahne17(i,soz){
 const p=perde17(),[a,b]=ikili17[i]
 const yeni=p.oda!==i;if(yeni)p.odaBas=p.t;p.oda=i
 const t0=p.odaBas
 p.sc=(g,w,h,t,top)=>oda17(g,w,h,top,oda17no[i],i,t,()=>{
  const u=t==null?1:Math.min(1,(t-t0)/1.1),e=ease16(u),way=u<1?u*44:0
  const kim=(who,x,y)=>kisi17(g,who,x,y,t,{left:true,talk:p.konus&&soz.who===who,hand:p.konus&&soz.who===who&&!soz.note,note:soz.note&&(soz.who===who),look:true})
  if(b!=null)kim(b,266,157)
  kim(a,242,172)
  if(i!==0&&i!==5&&a!==0&&b!==0)kisi17(g,0,150,158,t,{note:soz.yazdi})
  kisi17(g,-1,yumus17(120,176,e),yumus17(196,173,e),t,{way})
 })
}
function yol17(i){ // iki durak arasında Ece ile kısa yürüyüş
 const p=perde17();p.adim=null;p.oda=null;p.dur=false
 const once=i?kapi17[i-1]:[320,352],son=kapi17[i],orta=[320,196]
 const pts=[once,[(once[0]+orta[0])/2,(once[1]+orta[1])/2],orta,[(son[0]+orta[0])/2,(son[1]+orta[1])/2],son]
 // Meydandan geçen yumuşak yol: iki ikinci derece eğri
 const uz=u=>{const e=(A,B,C,v)=>[0,1].map(k=>(1-v)**2*A[k]+2*v*(1-v)*B[k]+v*v*C[k]);return u<.5?e(pts[0],pts[1],pts[2],u*2):e(pts[2],pts[3],pts[4],u*2-1)}
 const boy=Math.hypot(once[0]-orta[0],once[1]-orta[1])+Math.hypot(son[0]-orta[0],son[1]-orta[1]),sure=Math.max(1.8,Math.min(3,boy/95)),t0=p.t
 clearInterval(yaz17);p.konus=false;p.kutu.hidden=true;p.kutu.innerHTML='';karart17(p,0)
 ustBilgi17(i)
 const var_=()=>{p.adim=null;p.tik=null;p.yazi.innerHTML='';durak17(i)}
 p.yazi.className='yazi17 yol17';p.yazi.innerHTML='<p>Sıradaki durak</p>'+btn(places14[i]+' →','ask(false,'+stops14[i]+')','gold69')
 p.tik=var_
 p.sc=(g,w,h,t)=>{
  const u=t==null?1:Math.min(1,(t-t0)/sure),v=uz(u),d=uz(Math.max(0,u-.02)),q=uz(Math.max(0,u-.11)),sol=v[0]<d[0]-.05
  harita17(g,w,h,p,v[0],v[1]-8,170,t);halk17(g,t,sokak17)
  const way=u<1&&t!=null?u*boy*.8:0
  const iki=[[-1,q[0]-4,q[1]+5],[0,v[0]+5,v[1]]].sort((a,b)=>a[2]-b[2])
  for(const [who,x,y] of iki)kisi17(g,who,x,y,t,{s:H17,way,left:sol})
 }
 if(!reduced())p.adim=()=>{if(p.t-t0>sure+.35)var_()}
 else p.yazi.querySelector('button').focus({preventScroll:true})
 p.calm()
}
function durak17(i){
 const p=perde17();p.adim=null;p.yazi.innerHTML='';karart17(p,0);ustBilgi17(i,stops14[i])
 const [who,text]=giris17[i];odaSahne17(i,{who});kutu17({who,text,alt:ileri17(),tik:()=>oncesi17(stops14[i])})
}
function oncesi17(n){
 const i=durakNo17(n),who=voices14[n],yazdi=!stops14.includes(n);ustBilgi17(i,n)
 odaSahne17(i,{who,note:yazdi&&voices14[n-1]===who,yazdi})
 kutu17({who,text:once17[n],note:yazdi&&voices14[n-1]===who,alt:ileri17(),tik:()=>soru17(n)})
}
function soru17(n){
 const p=perde17(),i=durakNo17(n),q=D.tests[n],who=voices14[n]
 p.adim=null;p.yazi.innerHTML='';karart17(p,0);ustBilgi17(i,n);odaSahne17(i,{who})
 const secenek=q.opre.map((v,j)=>'<button type="button" class="choice" aria-pressed="'+(G.pre[n]===letters[j])+'" onclick="answerQuiz(false,'+n+','+j+')"><span>“'+esc(v)+'”</span></button>').join('')
 kutu17({who,text:q.pre,soru:true,alt:'<div class="choices69" role="group" aria-label="Yanıtın">'+secenek+'</div><div class="nav69">'+btn('← Geri','ask(false,'+(n-1)+')','prev69',!n)+btn('Böyle yanıtla →','soyle17('+n+')','gold69',!G.pre[n])+'</div>'})
}
function soyle17(n){
 if(!G.pre[n])return
 if(n<11&&!stops14.includes(n+1))return oncesi17(n+1)
 const i=durakNo17(n),[who,text]=sonra17[i]
 odaSahne17(i,{who,note:true,yazdi:true});kutu17({who,text,note:true,alt:ileri17(i<5?'Sıradaki durak · '+places14[i+1]:'Meydana geç'),tik:()=>i<5?yol17(i+1):meydan17()})
}
// ---------- Meydanda toplanma ve ilk gün ----------
const meydan17soz=[
 'Artık herkesi tanıyorsun. İlk değerlendirmelerini de kaydettik.',
 'Bazı konularda aynı fikirde olabiliriz, bazılarında olmayabiliriz. Önümüzde bunları deneyerek görebileceğimiz altı gün var.',
 'Duru seni meydanda bekliyor. Önce şu iki bilet meselesini çözelim.'
]
function notlar17(){
 dialog('Görev notları',para(D.case)+'<ol><li>W veya ↑ ile Duru’ya doğru yürü. E ile konuş. Bir soru sor, telefonda B5’i seç ve gördüklerini Duru’ya anlat.</li><li>WASD veya yön tuşlarıyla sarı halkaya yürü. E ile binaya gir. Her görev ertesi gün yeni bir yer açar. Kalıcı araç almak isteğe bağlı. Ofiste karakterlerle konuş, bilgisayardaki işi tamamla.</li><li>Sonuçtan bir kanıt seç ve kararını gerekçelendir.</li></ol><p>Altı gün boyunca kanıt topla ve satış kararını savun. Şehir hedefleri ek başarıdır.</p><details><summary>Karar puanları ve ipuçları</summary><p>Kanıt ve eylem birer puandır. İlk kararların her iki turda 3/4 hedefiyle değerlendirilir. Son seçimlerin şehir kalitesine eklenir. Uygun eylem bir riski kapatır. Üç merceği ipucu için kullan. Adada keşif yapmak puanını etkilemez.</p></details><details><summary>Öğrenme hedefleri ve TMMi</summary>'+D.lo.map(para).join('')+orientation()+'</details>')
}
function meydan17(k=0){
 const p=perde17();p.adim=null;p.oda=null;p.yazi.innerHTML='';karart17(p,0)
 if(!k)p.meyBas=p.t
 const t0=p.meyBas
 p.ust.innerHTML='<b class="tanis17">Şehir meydanı</b><div class="arac17">'+btn('Görev notları','notlar17()')+btn('Çık','leave()')+'</div>'
 const yer=[[0,340,198],[1,364,206],[2,280,206],[3,300,193],[4,383,198]]
 p.sc=(g,w,h,t,top)=>{
  const u=t==null?1:Math.min(1,(t-t0)/1.3),e=ease16(u),z=p.gun==null?0:t==null?1:ease16((t-p.gun)/1.6)
  harita17(g,w,h,p,yumus17(326,320,z),yumus17(190,206,z),yumus17(120,62,z),t,top,yumus17(150,100,z));halk17(g,t,[[18,214,150,8,40],[20,402,150,-7,40],[24,250,262,9,50]])
  for(const [who,x,y] of [...yer].sort((a,b)=>a[2]-b[2]))kisi17(g,who,x+(x-320)*(1-e)*1.4,y+(1-e)*(x<320?-22:26),t,{s:H17,left:x>320,way:u<1?u*40:0,talk:!who&&p.konus,hand:!who&&p.konus,look:true})
  kisi17(g,-1,320,218+(1-e)*30,t,{s:H17,way:u<1?u*40:0})
 }
 p.gun=null
 kutu17({who:0,text:meydan17soz[k],alt:ileri17(),tik:()=>k<2?meydan17(k+1):gun17()})
}
function gun17(){
 const p=perde17();clearInterval(yaz17);p.konus=false;p.kutu.hidden=true;p.kutu.innerHTML='';p.gun=p.t
 p.ust.innerHTML='';p.yazi.className='yazi17 baslik17 gun17'
 p.yazi.innerHTML='<h1>GÜN 1 — İlk Hata</h1>'+btn('Başla →','showBoard(false)','gold69')
 p.yazi.querySelector('button').focus({preventScroll:true});p.tik=null
 if(!reduced())p.adim=()=>{const q=p.t-p.gun;karart17(p,(q-3)/.6);if(q>3.7){p.adim=null;showBoard(false)}}
 if(soundOn)ding([392,494,587]);p.calm()
}
// ---------- Son testten önce Ece'nin defteri ----------
const defter17goren=new WeakSet()
function defter17(){
 const p=perde17();p.adim=null;p.oda=null;karart17(p,0);defter17goren.add(G)
 p.ust.innerHTML='<b class="tanis17">Yönetim kurulu</b><div class="arac17"><small>'+(G.draft?'Prova · ':'')+'Son test</small></div>'
 p.sc=(g,w,h,t,top)=>oda17(g,w,h,top,1,4,t,()=>{
  for(const [who,x,y] of [[4,262,150],[3,150,150],[2,128,164],[1,284,164]])kisi17(g,who,x,y,t,{left:x>205})
  kisi17(g,0,238,172,t,{left:true,note:true,talk:p.konus});kisi17(g,-1,176,173,t,{})
 })
 p.yazi.className='yazi17';p.yazi.innerHTML='<div class="defter17" aria-hidden="true"><div><b>İlk gün</b>'+'<i></i>'.repeat(6)+'</div><div><b>Bugün</b></div></div>'
 kutu17({who:0,note:true,text:'Altı gün önce buraya geldiğinde sana bazı sorular sormuştuk. Şimdi elinde gerçek test sonuçları, raporlar ve kendi deneyimlerin var. Bakalım bugün aynı problemlere nasıl yaklaşacaksın?',alt:ileri17('Kurula yanıt ver'),tik:()=>ask(true,0)})
}
tour14=function(){sinema17()}
intro=function(){meydan17()}
const degis17=exchange14
exchange14=function(post,n){
 if(!post)return soru17(n)
 if(!n&&B?.phase==='end'&&missing14()==null&&G?.pre?.length===12&&!defter17goren.has(G))return defter17()
 return degis17(post,n)
}
