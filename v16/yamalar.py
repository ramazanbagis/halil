import re
FILES=['sahne.js','canli.js','insan.js','kart.js','ders.js','oyuncu.js','film.js','ekip.js','atolye.js','oyunlar.js','sehir.js','sade.js']
def cut(a,b,new=''):
    """a ile başlayan, b'den hemen önce biten tek parçayı değiştirir."""
    global s
    if s.count(a)!=1:sys.exit(f'{s.count(a)} eşleşme: {a[:60]!r}')
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
# Şehir tuvali: yüzsüz figürler ve kaba kediler yerine canlı katman
put(" rect(0,0,1280,768,'rgba(255,119,36,'+(sun*.26)+')')\n"," frame16tick(cv,ms);live16(g,t,h)\n rect(0,0,1280,768,'rgba(255,119,36,'+(sun*.26)+')')\n")
put(" if(dawn)for(let j=0;j<8;j++)rect((t*8+j*192)%1550-275,69+j*71,272,9,'rgba(255,253,223,'+dawn*.1+')')\n","")
cut(" for(let i=0;i<7;i++){\n let X=149+i*48"," for(let i=0;i<Math.min(B.i,6);i++){\n let [X,Y]=homes62[i]"," if(shower)rain16(g)\n lights16(g,night)\n")
cut(" for(let j=0;j<2;j++){\n let X=194+j*150"," }\n requestAnimationFrame(loop)")
# Açılış: ekranı kapatan film yerine menünün arkasında yaşayan kartpostal
cut(" const layer=document.createElement('div');layer.className='intro9'","}\nfunction sessionStorage9()")

# V18 · Ölçüm, mini oyunda izlenebilecek hızda akar. Hesap ve sonuç aynıdır.
put("Math.min(2400,420+row.elapsedMs*.5)","sure18(row)")
