// ================= V17 · Konuşan karakterler =================
// Aynı küçük figürlerin konuşan, göz kırpan, el kaldıran halleri ve büyük portreler.
const ekip17=[0,1,2,3,17] // Ece, Can, Duru, Bora, Selin
const pozlar17=new Map(),ten17=['#bb734e','#e7a16e','#ffd39b','#8d5040']
function poz17(id,o){
 const key=[id,o.leg||0,+!!o.blink,+!!o.talk,+!!o.hand,+!!o.look].join()
 if(pozlar17.has(key))return pozlar17.get(key)
 const rects=[...decodeURIComponent(face11(id).match(/src="([^"]+)"/)[1]).matchAll(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="([^"]+)"/g)].map(m=>[+m[1],+m[2],+m[3],+m[4],m[5]])
 const [c,g]=sheet16(27,32),skin=rects.find(r=>r[0]===6&&r[1]===9&&r[2]===11)?.[4]||'#bb734e',d=o.look?1:0,late=[]
 rects.forEach(([x,y,w,h,col],k)=>{
  const leg=k<4?(k%2?2:1):0,arm=k>10&&k<14
  if(arm&&o.hand){late.push(k===13?[x+1,14,w,2,col]:[x+1,y-6,w,h,col]);return}
  const eye=y===12&&w<=2&&(x===8||x===14),mouth=x===11&&y===16&&w===2
  if(eye&&o.blink){g.fillStyle=h===2?'#93b7c6':skin;g.fillRect(x+d,y,w,h);g.fillStyle='#251c37';g.fillRect(x+d-(h===2?1:0),y+2,h===2?3:2,1);return}
  g.fillStyle=mouth&&o.talk?'#6d2138':col;g.fillRect(x+(eye||mouth?d:0),y-(leg&&leg===o.leg?3:0),w,mouth&&o.talk?2:h)
 })
 for(const [x,y,w,h,col] of late){g.fillStyle=col;g.fillRect(x,y,w,h)}
 pozlar17.set(key,c);return c
}
const oyuncu17=[]
function hazirla17(){ // seçilen karakterin üç adım karesi ve maskesi
 oyuncu17.length=0
 for(let f=0;f<3;f++){const im=new Image();im.src=look63(manager,f);oyuncu17.push(im)}
 const m=mask64();oyuncu17.mask=null
 if(m){const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(m.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="26" height="42" ').replace('viewBox="0 0 26 34"','viewBox="0 -8 26 42"'));oyuncu17.mask=im}
}
// who: -1 oyuncu, 0–4 ekip, 100+n ada halkı. s: 1 oda ölçeği, .74 harita ölçeği.
function kisi17(g,who,x,y,t,o={}){
 const s=o.s||1,calm=t==null,q=calm?0:t+(who+3)*1.7,way=o.way||0,leg=way?1+Math.floor(way/5)%2:0
 const breath=calm||way?0:(Math.sin(q*1.9)+1)*.35,blink=!calm&&q%3.7<.14
 g.save();g.translate(x,y);g.fillStyle='#19284255';g.fillRect(-9*s,-1.4*s,18*s,2.6*s);g.scale(o.left?-s:s,s)
 if(who===-1){
  const im=oyuncu17[leg]||oyuncu17[0]
  if(im?.naturalWidth){g.drawImage(im,0,0,26,24,-13,-33-breath,26,24+breath);g.drawImage(im,0,24,26,10,-13,-9,26,10)
   if(oyuncu17.mask?.naturalWidth)g.drawImage(oyuncu17.mask,-13,-41-breath,26,42)}
 }else{
  const id=who>=100?who-100:ekip17[who],talk=o.talk&&!calm&&Math.sin(t*13)+Math.sin(t*7.3)>-.2,hand=o.hand&&(calm||Math.sin(t*1.5)>-.35)
  const im=poz17(id,{leg,blink,talk,hand,look:o.look!==false&&!way})
  g.drawImage(im,0,0,27,26,-11.5,-32-breath,27,26+breath);g.drawImage(im,0,26,27,6,-11.5,-6,27,6)
 }
 if(o.crate){g.translate(-8.5,-18);crate16(g,0,0);g.translate(8.5,18)}
 if(o.note){const w=calm?0:Math.sin(t*9);box16(g,2,-15,11,9,C16.ink);g.fillStyle='#b95a4a';g.fillRect(3,-14,9,7);g.fillStyle='#fffbe7';g.fillRect(4,-14,7,6);g.fillStyle='#54618d';for(let k=0;k<3;k++)g.fillRect(5,-13+k*2,3+k%2*2,.8);g.fillStyle=C16.gold;g.fillRect(9+w,-17,1.4,5)}
 if(o.phone){g.fillStyle=C16.ink;g.fillRect(8,-23,4,8);g.fillStyle='#70ffe0';g.fillRect(9,-22,2,5)}
 if(o.paper){g.fillStyle=C16.ink;g.fillRect(3,-14,8,7);g.fillStyle='#fffbe7';g.fillRect(4,-13,6,5)}
 g.restore()
}
// 48 × 48 piksellik portreler
const yuz17=[
 {skin:'#bb734e',dark:'#96543c',hair:'#4c2842',hi:'#74405f',coat:'#684cb5',lite:'#8a6ed6',bg:'#f2c9a0',style:'bun'},
 {skin:'#e7a16e',dark:'#c17c50',hair:'#202340',hi:'#3c4270',coat:'#497ee1',lite:'#78a4f3',bg:'#bfe3d2',style:'crop'},
 {skin:'#ffd39b',dark:'#e5a672',hair:'#a64a30',hi:'#d4714a',coat:'#1eb19c',lite:'#55d4bf',bg:'#ffe08a',style:'pony'},
 {skin:'#8d5040',dark:'#6d3830',hair:'#55291f',hi:'#7d4433',coat:'#ce4851',lite:'#ec7475',bg:'#bcd9f2',style:'curl'},
 {skin:'#bb734e',dark:'#96543c',hair:'#d5c5ad',hi:'#f1e6d2',coat:'#54429a',lite:'#7661c0',bg:'#e3c6ee',style:'bob'}
]
function portre17(g,who,t,o={}){
 const calm=t==null,q=calm?1:t+who,ink='#251c37'
 g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,48,48)
 const b=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
 if(who>=100||who===-1){ // ada halkı: figürün başı
  b(0,0,48,48,'#bfe3d2');g.imageSmoothingEnabled=false
  if(who===-1){if(oyuncu17[0]?.naturalWidth)g.drawImage(oyuncu17[0],0,0,26,26,-2,1,52,52)}
  else g.drawImage(poz17(who-100,{look:true,blink:!calm&&q%3.7<.14,talk:o.talk&&!calm&&Math.sin(t*13)>0}),0,0,23,24,1,0,46,48)
  return
 }
 const f=yuz17[who],up=calm?0:Math.sin(q*1.9)>.35?1:0,y=1-up,talk=o.talk&&!calm,blink=!calm&&(q%3.9<.13||q%3.9>3.8),hand=talk&&Math.sin(t*1.5)>-.2
 b(0,0,48,48,f.bg);for(let k=0;k<6;k++)b(k*9-3+k%2*2,40-k%3*13,4,4,'#ffffff3d')
 const hair=(x,Y,w,h)=>{b(x,Y+1,w,h-2,ink);b(x+1,Y,w-2,h,ink);b(x+1,Y+1,w-2,h-2,f.hair)}
 // Arka saç
 if(f.style==='bun'){hair(16,1+y,16,11);b(19,3+y,6,2,f.hi);b(15,9+y,18,3,'#8a6ed6')}
 if(f.style==='pony'){hair(4,13+y,10,24);b(6,16+y,2,13,f.hi);b(6,12+y,7,4,'#1eb19c')}
 if(f.style==='bob'){hair(9,9+y,30,28);b(11,14+y,2,19,f.hi)}
 // Gövde
 b(7,40+y,34,9,ink);b(10,38+y,28,3,ink);b(8,41+y,32,8,f.coat);b(11,39+y,26,4,f.coat);b(9,42+y,3,6,f.lite)
 b(19,33+y,10,8,ink);b(20,33+y,8,8,f.dark)
 if(who===0){b(17,40+y,14,4,'#fff3da');b(21,40+y,6,2,f.dark);b(31,42+y,6,5,ink);b(32,43+y,4,3,C16.gold)}
 if(who===1){b(18,40+y,12,3,'#fff3da');b(13,40+y,3,8,'#ffbc38');b(32,40+y,3,8,'#ffbc38');b(13,45+y,22,3,'#744039')}
 if(who===2)b(17,40+y,14,3,'#fff3da')
 if(who===3){b(17,40+y,14,2,'#fff3da');b(22,43+y,4,5,f.lite)}
 if(who===4){b(17,40+y,14,8,'#fff3da');b(22,41+y,4,7,'#a52858');b(14,39+y,4,9,f.lite);b(30,39+y,4,9,f.lite)}
 // Baş
 b(12,14+y,24,19,ink);b(13,12+y,22,23,ink);b(15,35+y,18,1,ink)
 b(13,14+y,22,19,f.skin);b(15,33+y,18,2,f.skin);b(13,30+y,2,3,f.dark);b(33,16+y,2,17,f.dark);b(16,34+y,16,1,f.dark)
 if(f.style!=='bob')for(const x of [10,35]){b(x,22+y,3,7,ink);b(x+(x<20?1:0),23+y,2,5,f.dark)}
 // Yüz: bakış oyuncuya dönük
 const brow=hand?18:19;b(17,brow+y,6,1,f.style==='bob'?'#a3917a':f.hair);b(27,brow+y,6,1,f.style==='bob'?'#a3917a':f.hair)
 for(const x of [18,28])if(blink)b(x,24+y,5,1,ink);else{b(x,21+y,5,5,'#fffaf0');b(x,21+y,5,1,ink);b(x+2,22+y,3,4,ink);b(x+3,22+y,1,1,'#fff')}
 b(25,26+y,2,2,f.dark);b(15,28+y,3,2,'#f2816766');b(31,28+y,3,2,'#f2816766')
 const m=talk?Math.floor(t*8.5)%4:0
 if(m===1||m===3){b(22,30+y,7,3,ink);b(23,30+y,5,1,'#fff3da');b(23,32+y,5,1,'#d75f68')}else if(m===2)b(23,30+y,5,2,'#6d2138');else{b(22,31+y,7,1,'#8c3540');b(28,30+y,1,1,'#8c3540')}
 // Ön saç ve aksesuar
 if(f.style==='bun'){b(12,9+y,24,7,ink);b(13,8+y,22,2,ink);b(13,10+y,22,6,f.hair);b(13,15+y,5,5,f.hair);b(32,15+y,3,4,f.hair);b(17,11+y,9,1,f.hi);b(15,12+y,5,1,f.hi)}
 if(f.style==='crop'){b(11,8+y,26,8,ink);b(14,6+y,20,3,ink);b(12,9+y,24,7,f.hair);b(15,7+y,18,3,f.hair);b(12,15+y,3,6,f.hair);b(33,15+y,3,6,f.hair);b(16,16+y,4,2,f.hair);b(23,16+y,5,1,f.hair);b(17,9+y,10,2,f.hi)}
 if(f.style==='pony'){b(12,8+y,24,9,ink);b(13,7+y,20,2,ink);b(13,9+y,22,7,f.hair);b(13,16+y,8,3,f.hair);b(13,18+y,4,3,f.hair);b(18,10+y,11,1,f.hi);b(16,12+y,5,1,f.hi)
  b(9,18+y,6,13,ink);b(10,19+y,4,11,'#ffcb41');b(34,18+y,6,13,ink);b(35,19+y,4,11,'#ffcb41');b(12,6+y,24,1,ink);b(10,8+y,2,11,ink);b(36,8+y,2,11,ink);b(12,7+y,24,1,'#ffcb41');b(11,30+y,1,4,ink);b(12,33+y,8,1,ink);b(19,32+y,2,2,'#ffcb41')}
 if(f.style==='curl'){for(const [x,Y] of [[8,8],[15,4],[23,4],[31,8]])hair(x,Y+y,10,11);b(13,13+y,22,4,f.hair);b(17,6+y,4,2,f.hi);b(25,6+y,4,2,f.hi);b(10,10+y,3,2,f.hi);b(33,10+y,3,2,f.hi)}
 if(f.style==='bob'){b(10,8+y,28,8,ink);b(13,6+y,22,3,ink);b(11,9+y,26,7,f.hair);b(14,7+y,20,3,f.hair);b(10,15+y,4,18,f.hair);b(34,15+y,4,18,f.hair);b(14,16+y,6,2,f.hair);b(17,9+y,12,2,f.hi)}
 if(who>2){const c=blink?'#93b7c655':'#bee1ed55';for(const x of [16,26]){b(x,20+y,9,1,ink);b(x,27+y,9,1,ink);b(x,20+y,1,8,ink);b(x+8,20+y,1,8,ink);b(x+1,21+y,7,6,c)}b(24,22+y,3,1,ink)}
 // El hareketi
 if(hand){const w=Math.sin(t*3)>0?1:0,x=36+w;b(x-1,36,9,12,ink);b(x,39,7,9,f.coat);b(x,38,7,2,f.lite);b(x-1,29,9,9,ink);b(x,31,7,6,f.skin);b(x,29,2,3,f.skin);b(x+3,28,2,4,f.skin);b(x+6,29,1,3,f.skin);b(x+1,35,5,1,f.dark)}
 else if(o.note){b(28,37,17,11,ink);b(29,38,15,10,'#b95a4a');b(30,38,13,9,'#fffbe7');for(let k=0;k<3;k++)b(32,40+k*2,5+k%2*3,1,'#7a86b0');const w=calm?0:Math.round(Math.sin(t*8));b(38+w,33,2,7,ink);b(38+w,32,2,5,C16.gold);b(39+w,38,5,4,f.skin)}
}
