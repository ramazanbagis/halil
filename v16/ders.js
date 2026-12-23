// ---------- Eğitim anları: yalnızca ekranda zaten duran bilgiyi görsel olarak bağlar ----------
const mark16=(()=>{ // Her günün kanıtı için tek simge: plan, saat, bilet, sunucu, yük, sahne
 const memo=[];return i=>memo[i]??=(()=>{const [c,g]=sheet16(16,16);frame16(g,1,0,14,16,['#fffbe7','#ffe9bd','#ffd7e2','#d5f3f0','#e2f3cf','#e6d9fb'][i])
  if(i===0)for(let k=0;k<4;k++){box16(g,3,3+k*3,2,2,flags16[k]);box16(g,6,3+k*3,7,1,C16.ink)}
  if(i===1){oval16(g,8,8,5,5,C16.ink);oval16(g,8,8,4,4,'#fffbe7');line16(g,8,8,8,5,C16.ink);line16(g,8,8,10,9,'#c1487f')}
  if(i===2){frame16(g,2,5,12,7,C16.gold);box16(g,9,5,1,7,C16.ink);star16(g,6,8.5,.6,C16.ink)}
  if(i===3)for(let k=0;k<3;k++){frame16(g,3,2+k*4,10,4,'#5fa4b7');box16(g,10,3+k*4,2,2,'#70ffb8')}
  if(i===4)for(let k=0;k<4;k++)box16(g,3+k*3,12-[3,6,4,9][k],2,[3,6,4,9][k],k===3?'#d8584e':'#2f8a6a')
  if(i===5){frame16(g,2,3,12,9,'#543357');star16(g,8,7,.9,C16.gold);box16(g,2,12,12,2,C16.ink)}
  return c.toDataURL()})()})()
const icon16=i=>'<img alt="" aria-hidden="true" class="mark16" src="'+mark16(i)+'">'
const recapOld16=recap15
recap15=function(box,n){
 recapOld16(box,n);if(!n)return
 box.querySelector('.tag15')?.insertAdjacentHTML('afterbegin',icon16(n-1))
 const panel=box.querySelector('.story67').firstElementChild;panel.classList.add('file16')
 panel.insertAdjacentHTML('beforeend','<i class="seal16" aria-hidden="true"></i>')
}
const studyOld16=study63
study63=function(j){
 const out=studyOld16(j)
 document.querySelectorAll('#compare63 details[data-day]').forEach(d=>{const s=d.querySelector('summary');if(s&&!s.querySelector('.mark16'))s.insertAdjacentHTML('afterbegin',icon16(+d.dataset.day))})
 return out
}
{const [c,g]=sheet16(34,34);star16(g,9,9,1.4,'#ffffff');star16(g,26,26,1.4,'#ffffff');document.documentElement.style.setProperty('--file16','url('+c.toDataURL()+')')}
{const [c,g]=sheet16(26,26);oval16(g,13,13,12,12,'#8e2f5c');oval16(g,13,13,10,10,'#c1487f');star16(g,13,13,1.9,'#fff1c3');document.documentElement.style.setProperty('--seal16','url('+c.toDataURL()+')')}
