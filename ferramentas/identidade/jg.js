#!/usr/bin/env node
// Peças do @jus.gest na identidade "Grifo nosso". Ver LEIAME.md.
const fs=require('fs'),path=require('path'),{execSync}=require('child_process');
let pw;try{pw=require('playwright')}catch{pw=require(path.join(execSync('npm root -g').toString().trim(),'playwright'))}
const A=process.argv.slice(2);let jobs;
if(A[0]=='lote')jobs=JSON.parse(fs.readFileSync(A[1]));
else{const j={tipo:A[0]};for(let i=1;i<A.length;i+=2)j[A[i].replace(/^--/,'')]=A[i+1];for(const k of['fx','fy','zoom','max','base','larg','dur','fim','linhas','altura'])if(j[k]!=null)j[k]=+j[k];jobs=[j]}
// "fls":"auto": número do post no feed (posts que já estão no perfil + 1), lido da API; sem rede, sai sem número
let base=null;const folha=()=>{if(base===null){try{base=JSON.parse(execSync('curl -s -m 15 "https://graph.facebook.com/v21.0/17841453847288993?fields=media_count"')).media_count||0}catch{base=0}}return base};
{let i=0;for(const j of jobs)if(j.fls=='auto'){const b=folha();j.fls=b?'fls. '+(b+1+(j.ordem??i++)):''}}
const PAG={folha:'folha.html',recorte:'tela.html',selo:'tela.html',animado:'tela.html',destaque:'destaque.html'},FN={folha:'montarFolha',recorte:'montarTela',selo:'montarTela',animado:'montarTela',destaque:'montarDestaque'};
(async()=>{const b=await pw.chromium.launch(),n=Math.min(4,jobs.length);let k=0;
const trab=async()=>{const p=await b.newPage();for(;;){const j=jobs[k++];if(!j)break;const T=j.tipo,alfa=/tela/.test(PAG[T]);
  if(typeof j.itens=='string')j.itens=j.itens.split('|').map(x=>x.split(/ (?:—|--) /));if(typeof j.lei=='string')j.lei={texto:j.lei};
  if(T=='selo'){delete j.manchete;j.base=j.base||330}
  await p.setViewportSize({width:1080,height:T=='post'||T=='folha'?1440:1920});await p.goto('file://'+__dirname+'/'+(PAG[T]||'modelo.html'));await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())));
  if(j.foto)j.fotoUrl='file://'+encodeURI(path.resolve(j.foto));const r=await p.evaluate(([f,j])=>window[f](j),[FN[T]||'montar',j]);
  await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode()))); // sem isto o símbolo da aba às vezes não aparece
  const o=path.resolve(j.out);fs.mkdirSync(path.dirname(o),{recursive:true});
  if(T=='animado'){ // sequência de PNG com transparência, 30 qps: out é uma pasta
    fs.mkdirSync(o,{recursive:true});const N=Math.round((j.dur||4)*30);j.fim=j.fim??(j.dur||4);let ant=null;
    for(let i=0;i<N;i++){const t=i/30,parado=t>1.4&&t<j.fim-.27,f=o+'/'+String(i).padStart(4,'0')+'.png';
      if(parado&&ant)fs.copyFileSync(ant,f);else{await p.evaluate(([t,j])=>pintar(t,j),[t,j]);await p.screenshot({path:f,omitBackground:true});ant=parado?f:null}}}
  else await p.screenshot({path:o,...(alfa?{omitBackground:true}:/jpe?g$/.test(o)?{type:'jpeg',quality:93}:{})});
  console.log(j.out,JSON.stringify(r))}};
await Promise.all([...Array(n)].map(trab));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
