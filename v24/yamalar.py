# Yürüyenler: kare seçimi yön ve gidilen yola göre
cut("  const img=a.img16??=a.el.querySelector('img');a.set16??=steps16of(img.src)\n"," }\n // Oyuncu yaklaşınca","  adim24(a,a.img16??=a.el.querySelector('img'))\n")
# İskeleden meydana yürüyüş: normal hızda, kamera takip eder
put("const c=ease16(q/1.5),y=T>=yuru17?Math.min(46,(T-yuru17)*(t==null?100:7)):0,a=t==null?1:c","const c=ease16(q/1.5),y=T>=yuru17?Math.min(178,(T-yuru17)*(t==null?100:27)):0,a=t==null?1:c")
cut("   harita17(g,w,h,p,322,576-y*.8,t==null","  }\n }\n if(reduced())T=.01","""   harita17(g,w,h,p,322,576-Math.max(0,y-9),t==null?124:yumus17(165,124,q/3),t,top)
   sail16(g,286,632,t??1,1,false)
   const yur=y>0&&y<178&&t!=null,y2=Math.max(0,y-6),yur2=y2>0&&y2<172&&t!=null
   kisi17(g,0,336,588-y,t,{s:H17,left:!yur,talk:p.konus,el:!yur&&p.konus&&Math.sin((t??0)*1.4)>0?'kaldir':'',way:yur?y+1:0,yon:yur?2:0})
   kisi17(g,-1,yumus17(296,312,a*1.6),yumus17(630,590,a)-Math.min(172,y2),t,{s:H17,way:a<1&&t!=null?a*44+1:yur2?y2+1:0,yon:a<1&&t!=null||yur2?2:0})
""")
# Odaya ve meydana giriş: adım karesi gidilen yolla eşleşir
put("e=ease16(u),way=u<1?u*44:0","e=ease16(u),way=u<1?e*61+1:0")
# Işık: düz renk örtüsü yerine, altındaki resmi çarpan ayrı bir gölge katmanı
put("box16(g,x-2,y-1,5,2,C16.ink);glow16.push([x,y-16])","box16(g,x-2,y-1,5,2,C16.ink);glow16.push([x,y-16,1])")
cut(" rect(0,0,1280,768,'rgba(255,119,36,'+(sun*.26)+')')\n"," for(let i=0;i<70;i++)rect(115+i%3*159"," isik24(cv,g,t,h)\n")
put("box16(g,0,0,1280,768,k===4?'rgba(24,16,77,.47)':'rgba(83,35,68,.17)')","boya24(g,k===4?20.4:17.6,t,p.isik24??=p.lights.concat(isiklar24(4)),[0,0,1280,768])")
put("box16(g,ox,oy,402,227,mode===2?'rgba(35,32,92,.34)':'rgba(24,20,78,.46)')","boya24(g,mode===2?19.7:20.2,t,[[878,100,1],[912,100,1],[1147,104,1],[1181,104,1],[843,150,1],[843,240,1],[950,276,1],[995,276,1],[1040,276,1],[1085,276,1]],[ox,oy,402,227],[[1028,130,150,mode===2?.5:.85],[1028,235,120,.35]])")
put("'+.34*(1-ease16((t-4)/3))+')","'+.15*(1-ease16((t-4)/3))+')")
# Gün sonu filmi ve açılış haritası aynı ışığı kullanır
put("g.drawImage(p.map,0,0);view16=[cx-vw/2-10,cy-vh/2-10,cx+vw/2+10,cy+vh/2+10];live16(g,t??6.6,10.2,0)","g.drawImage(p.map,0,0);view16=[cx-vw/2-10,cy-vh/2-10,cx+vw/2+10,cy+vh/2+10];live16(g,t??6.6,10.2,0);bulut24(g,t??6.6,view16)")
# Ofisteki ekip: işi alınca konuşur, beklerken kıpırdar
put("  for(const {p,d,X,masada} of sira){\n   const x=p.x\n","  for(const {p} of sira)sozCiz24(g,p,t,W)\n  for(const {p,d,X,masada} of sira){\n   const x=p.x\n   if(p.soz24&&t!=null&&t-p.soz24.t<2.3)continue\n")
put("note:!p.yuru&&!masada&&!d.uyari,hand:!p.yuru&&d.uyari,talk:!p.yuru&&d.uyari})","note:!p.yuru&&!masada&&!d.uyari&&!(t!=null&&(t+k*3.3)%10<1.6),el:!p.yuru&&!masada&&!d.uyari&&t!=null&&(t+k*3.3)%10<1.6?['dusun','kasi','kaldir'][k%3]:'',hand:!p.yuru&&d.uyari,talk:!p.yuru&&(d.uyari||p.soz24&&t!=null&&t-p.soz24.t<1.2)})")
