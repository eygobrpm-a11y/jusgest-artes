// Grifo JusGest: traço de marca-texto de ponta chanfrada. As pontas têm a mesma inclinação do símbolo (dx 34 / dy 42).
const INC=34/42;
function rnd(s){let t=s>>>0||1;return()=>{t^=t<<13;t^=t>>>17;t^=t<<5;return((t>>>0)%10000)/10000}}
function tracoGrifo(w,h,cor,seed){
  const r=rnd(seed*7919+13),dx=h*INC*.62,N=Math.max(6,Math.round(w/46)),am=h*.028;
  const ond=()=>{let a=r()*6.28,b=r()*6.28,k1=1.2+r()*1.3,k2=3+r()*3;return t=>am*(Math.sin(a+t*k1*6.28)*.7+Math.sin(b+t*k2*6.28)*.45)};
  const T=ond(),B=ond();let top=[],bot=[];
  for(let i=0;i<=N;i++){const t=i/N;top.push([dx+t*(w-dx),am*1.5+T(t)]);bot.push([t*(w-dx),h-am*1.5+B(t)])}
  const L=p=>p.map((q,i)=>{if(!i)return`${q[0].toFixed(1)},${q[1].toFixed(1)}`;const a=p[i-1],mx=(a[0]+q[0])/2;return`C${mx.toFixed(1)},${a[1].toFixed(1)} ${mx.toFixed(1)},${q[1].toFixed(1)} ${q[0].toFixed(1)},${q[1].toFixed(1)}`}).join(' ');
  const path=`M${L(top)} L${L(bot.slice().reverse())} Z`;
  const id='g'+Math.round(r()*1e8);let ris='';
  for(let i=0;i<7;i++){const y=h*(.08+.84*r()),a=r()*.35*w,b=w*(.6+.4*r());ris+=`<line x1="${a}" x2="${b}" y1="${y}" y2="${y+(r()-.5)*4}" stroke="#fff" stroke-opacity="${.10+.16*r()}" stroke-width="${1.2+r()*h*.035}"/>`}
  const e=h*.16; // tinta acumulada onde a ponta encosta e onde levanta
  const poca=(x,o)=>`<polygon points="${x+dx},0 ${x+dx+e},0 ${x+e},${h} ${x},${h}" fill="#C98A00" fill-opacity="${o}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible;display:block"><defs><clipPath id="${id}"><path d="${path}"/></clipPath></defs><path d="${path}" fill="${cor}"/><g clip-path="url(#${id})">${ris}${poca(0,.16)}${poca(w-dx-e,.22)}<rect x="0" y="${h*.46}" width="${w}" height="${h*.10}" fill="#C98A00" fill-opacity=".07"/></g></svg>`}
function grifar(raiz,{cor='#FFDD33',alto=.98,sobra=.14,desce=.04}={}){
  let n=0;raiz.querySelectorAll('mark').forEach(m=>{
    m.style.background='none';m.style.color=document.body.classList.contains('azul')?'#0C1628':'inherit';m.style.position='relative';m.style.zIndex=1;
    const fs=parseFloat(getComputedStyle(m).fontSize),base=raiz.getBoundingClientRect();
    const rg=document.createRange();rg.selectNodeContents(m);let ls=[];
    for(const q of rg.getClientRects()){const u=ls.find(l=>Math.abs(l.top-q.top)<fs*.4);if(u){u.left=Math.min(u.left,q.left);u.right=Math.max(u.right,q.right)}else ls.push({left:q.left,right:q.right,top:q.top,bottom:q.bottom})}
    ls.forEach(l=>{n++;const h=fs*alto,cy=(l.top+l.bottom)/2+fs*desce,w=l.right-l.left+fs*sobra*2+h*INC*.35;
      const d=document.createElement('div');d.className='gr';d.style.cssText=`position:absolute;z-index:0;left:${l.left-base.left-fs*sobra-h*INC*.18}px;top:${cy-base.top-h/2}px;transform:rotate(${(n%2?-.5:.35)}deg)`;
      d.innerHTML=tracoGrifo(w,h,cor,n*31+Math.round(w));raiz.insertBefore(d,raiz.firstChild)})})}
