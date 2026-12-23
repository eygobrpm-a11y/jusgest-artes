// Roda dentro da página (modelo.html). Monta uma peça a partir de um pedido {tipo, foto, manchete, aba, ...}.
const ABAS={ // nome da série -> [fundo da aba, cor da letra]
  noticia:['#000D27','#fff'], tocantins:['#D4AB67','#0C1628'], oab:['#B5301C','#fff'],
  vida:['#1F6A50','#fff'], penal:['#5A1F33','#fff'], jusgest:['#D4AB67','#0C1628']};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
// "Texto com [trecho grifado]" -> spans; espaço duro entre número e unidade para não quebrar "8 de janeiro" no meio do número
const marcar=t=>esc(t).replace(/(R\$|nº|art\.|arts\.|§) /g,'$1\u00a0').replace(/(\d) (anos?|dias?|m[eê]s|meses|horas?|mil|milhão|milhões|vezes|pessoas|casos)\b/g,'$1\u00a0$2').split(/(\[[^\]]+\])/).filter(Boolean).map(p=>p[0]=='['?`<mark>${p.slice(1,-1)}</mark>`:`<span>${p}</span>`).join('');
const linhas=el=>{const r=document.createRange();r.selectNodeContents(el);const t=[];for(const q of r.getClientRects())if(q.width>2&&!t.some(y=>Math.abs(y-q.top)<q.height*.5))t.push(q.top);return t.length};
function ajustar(h,max,min,altura,nl){for(let f=max;f>=min;f-=2){h.style.fontSize=f+'px';if(h.scrollWidth<=h.clientWidth+1&&h.offsetHeight<=altura&&linhas(h)<=nl)return f}return min}
function porAba(ab,j){const [fc,fl]=ABAS[j.cor||'noticia']||ABAS.noticia;ab.style.background=fc;ab.style.color=fl;
  ab.innerHTML=`<img src="${fl=='#fff'?'simbolo-branco.png':'simbolo-azul.png'}">${esc(j.aba||'')}`;if(!j.aba)ab.style.gap=0}
// se o trecho grifado parte no meio ("E / não vai presa"), tenta começar o trecho em linha nova sem encolher muito a letra
const largLinhas=el=>{const r=document.createRange();r.selectNodeContents(el);const L=[];for(const q of r.getClientRects()){if(q.width<3||q.height>parseFloat(getComputedStyle(el).fontSize)*1.6)continue;const u=L.find(l=>Math.abs(l.t-q.top)<q.height*.5);if(u){u.a=Math.min(u.a,q.left);u.b=Math.max(u.b,q.right)}else L.push({t:q.top,a:q.left,b:q.right})}return L.map(l=>l.b-l.a)};
function ajustarGrifo(h,...a){const f=ajustar(h,...a),m=h.querySelector('mark');if(!m||h.querySelectorAll('mark').length>1||!m.previousSibling)return f;
  const r=document.createRange();r.selectNodeContents(m);const L=[...r.getClientRects()].filter(q=>q.width>2);if(L.length<2||L[0].left-h.getBoundingClientRect().left<f)return f;
  const antes=h.innerHTML;m.previousSibling.style.cssText='display:block;text-wrap:balance';const g=ajustar(h,...a),w=largLinhas(h);if(g>=f*.9&&h.offsetHeight<=a[2]&&linhas(h)<=a[3]&&Math.min(...w)>=Math.max(...w)*.5)return g;h.innerHTML=antes;h.style.fontSize=f+'px';return f}
async function montar(j){
  const $=q=>document.querySelector(q),W=1080,H=j.tipo=='post'?1440:1920,b=$('#bloco'),fo=$('#folha'),h=$('h1'),ab=$('#aba');
  document.body.style.height=H+'px';if(j.cor=='jusgest')document.body.classList.add('azul');
  const im=new Image();im.src=j.fotoUrl;await im.decode();const iw=im.naturalWidth,ih=im.naturalHeight;
  let modo=j.modo||(Math.max(W/iw,H/ih)>(j.tipo=='post'?1.75:2.2)?'meia':'cheia');
  const base=j.tipo=='post'?0:(j.tipo=='capa'?290:330); // distância do bloco até a borda de baixo
  if(base)modo=j.modo||'cheia';
  const cheio=modo!='cheia';
  b.style.width=(cheio?W:W-84)+'px';b.style.bottom=base+'px';
  porAba(ab,j);
  h.innerHTML=marcar(j.manchete);$('#pe .cr').textContent=j.credito||'';$('#pe .fls').textContent=j.fls||'';
  if(!j.credito&&!j.fls)$('#pe').style.display='none';
  fo.style.paddingBottom=(j.tipo=='post'?44:40)+'px';
  let visH;
  if(modo=='inteira'){visH=Math.round(W*ih/iw);b.style.top=visH+'px';b.style.bottom='0';b.style.background='var(--papel)';fo.style.paddingTop='34px';
    ajustarGrifo(h,150,64,H-visH-76-34-44-60,5);$('#pe').style.cssText+=';position:absolute;left:44px;right:44px;bottom:44px;padding:0';fo.style.height=(H-visH-76)+'px'}
  else{ajustarGrifo(h,j.max||(j.tipo=='post'?132:138),60,j.tipo=='post'?450:480,4);visH=H-base-b.offsetHeight+(cheio?76:0)}
  // foto: o ponto de interesse (fx, fy) vai para o centro da área que sobra acima do bloco
  const fd=$('#foto'),fx=j.fx??.5,fy=j.fy??.42,area=modo=='cheia'?H:visH;fd.style.height=area+'px';
  const s=Math.max(W/iw,area/ih)*(j.zoom||1),w=iw*s,hh=ih*s,cl=(v,a,z)=>Math.min(z,Math.max(a,v));
  im.style.width=w+'px';im.style.height=hh+'px';im.style.left=cl(W/2-fx*w,W-w,0)+'px';im.style.top=cl((j.tipo=='post'?visH*.5:240+(visH-240)*.52)-fy*hh,area-hh,0)+'px';fd.appendChild(im);
  grifar(h);return {modo,fonte:h.style.fontSize,linhas:linhas(h),escalaFoto:+s.toFixed(2)}}

// Página de dentro do carrossel: folha de autos. {manchete, itens:[["título","texto"],...], lei:{texto:"Art. ... [trecho]"}, credito (fonte), fls, aba, cor, ultima}
async function montarFolha(j){
  const $=q=>document.querySelector(q),h=$('h1'),c=$('#corpo');porAba($('#aba'),j);$('#num').textContent=j.fls||'';$('#pe .cr').textContent=j.credito||'';if(j.ultima)$('#seta').style.display='none';
  h.innerHTML=marcar(j.manchete);ajustarGrifo(h,j.max||96,56,320,3);
  const it=j.itens||[],num=j.numerar??it.length>1;
  c.innerHTML=(j.lei?`<div class="lei">${marcar(j.lei.texto)}${/\[/.test(j.lei.texto)?' <span class="gn">(grifo nosso)</span>':''}</div>`:'')+it.map(([a,b],i)=>`<div class="it ${num?'':'semn'}"><div class="n">${i+1}</div><div><div class="a">${esc(a)}</div><div class="b">${esc(b)}</div></div></div>`).join('');
  // maior letra que ocupa até 78% da área livre
  let k=1.36;const tam=()=>{for(const[q,f]of[['.a',42],['.b',39],['.lei',46],['.n',60]])c.querySelectorAll(q).forEach(e=>e.style.fontSize=f*k+'px')},soma=()=>[...c.children].reduce((a,e)=>a+e.offsetHeight,0);
  tam();while(k>.7&&soma()>c.clientHeight*.78){k-=.03;tam()}
  grifar(h);c.querySelectorAll('.lei').forEach(e=>grifar(e,{alto:1.12,sobra:.08,desce:0}));
  return {fonte:h.style.fontSize,miolo:+k.toFixed(2),cabe:soma()<=c.clientHeight}}
// Peça transparente para vídeo: {manchete, aba, cor, base (y de baixo da folha), credito}. pintar(t) anima: a folha entra, o grifo risca, tudo sai.
async function montarTela(j){
  const $=q=>document.querySelector(q),h=$('h1'),b=$('#bloco'),ab=$('#aba'),fo=$('#folha');porAba(ab,j);
  if(j.cor=='jusgest')document.body.classList.add('azul');
  b.style.bottom=(1920-(j.base||1248))+'px';b.style.width=(j.larg||970)+'px';
  if(!j.manchete){fo.style.display='none';return {}} // só a aba (selo)
  let t=j.manchete;if(!/\[/.test(t)&&j.auto!==false)t=autoGrifo(t);
  h.innerHTML=marcar(t);$('#pe .cr').textContent=j.credito||'';if(!j.credito)$('#pe').style.display='none';
  ajustarGrifo(h,j.max||98,54,j.altura||330,j.linhas||3);
  const w=Math.max(...[...h.children].flatMap(e=>[...e.getClientRects()].map(r=>r.right)))+64;b.style.width=Math.min(j.larg||970,Math.max(w,520))+'px';
  grifar(h);return {fonte:h.style.fontSize,linhas:linhas(h)}}
// sem colchetes no texto: grifa a última frase curta ou as últimas palavras
function autoGrifo(t){const m=t.match(/^(.*[.?!:,]\s+)(\S.*)$/s);if(m&&m[2].split(/\s+/).length<=5)return m[1]+'['+m[2]+']';const p=t.split(/\s+/),n=p.length>5?3:Math.max(1,Math.ceil(p.length/2));return p.slice(0,-n).join(' ')+' ['+p.slice(-n).join(' ')+']'}
const suave=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
function pintar(t,j){const b=document.querySelector('#bloco'),g=[...document.querySelectorAll('.gr svg')].reverse(),fim=j.fim??1e9,ent=suave(t/.28),sai=suave((t-fim+.25)/.25);
  b.style.transform=`translateX(${-(1-ent)*1080-sai*1080}px)`;
  g.forEach((s,i)=>{const k=suave((t-.38-i*.26)/.3);s.style.clipPath=`inset(-20% ${(100-k*112).toFixed(1)}% -20% -12%)`})}
// Capa de destaque: {sigla:"TO"} ou {sigla:"logo"}. O Instagram corta um círculo no meio.
async function montarDestaque(j){const h=document.querySelector('h1');
  if(j.sigla=='logo'){h.innerHTML='<img src="simbolo-azul.png">';await h.firstChild.decode();const r=h.getBoundingClientRect(),d=document.createElement('div');d.style.cssText=`position:absolute;z-index:0;left:-150px;top:40px`;d.innerHTML=tracoGrifo(r.width+300,250,'#FFDD33',5);h.insertBefore(d,h.firstChild);return {}}
  h.innerHTML=`<mark>${esc(j.sigla)}</mark>`;ajustar(h,j.max||480,120,700,1);while(h.firstChild.getBoundingClientRect().width>700)h.style.fontSize=parseFloat(h.style.fontSize)-10+'px';grifar(h,{alto:.86,sobra:.22,desce:.05});return {fonte:h.style.fontSize}}
