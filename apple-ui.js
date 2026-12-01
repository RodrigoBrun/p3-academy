'use strict';
// Apply shared semantics and presentation after each application render.
(function(){
const app=document.querySelector('#app');
function polish(){
 document.querySelectorAll('nav a').forEach(a=>{a.classList.contains('active')?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const labels={filterModule:'Filtrar por tema',filterType:'Filtrar por formato',filterLevel:'Filtrar por nivel',patternMod:'Elegir tema de la biblioteca'};
 for(const [id,label] of Object.entries(labels)){document.getElementById(id)?.setAttribute('aria-label',label)}
 app.querySelectorAll('.bar:not([aria-label])').forEach(bar=>{bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Dominio de ejercicios');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');bar.setAttribute('aria-valuenow',parseFloat(bar.firstElementChild.style.width)||0)});
 app.querySelectorAll('pre:not([data-highlighted])').forEach(pre=>{
  pre.dataset.highlighted='true';const source=pre.textContent;const tokens=/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(public|private|protected|internal|class|interface|return|new|void|var|if|else|throw|try|catch|using|namespace|async|await|Task|int|string|bool|true|false|null|override|virtual|static|readonly|base|this|get|set|foreach|in|is|as)\b|\b(\d+)\b/g;
  const fragment=document.createDocumentFragment();let last=0;
  for(const match of source.matchAll(tokens)){fragment.append(document.createTextNode(source.slice(last,match.index)));const span=document.createElement('span');span.className=match[1]?'syntax-comment':match[2]?'syntax-string':match[3]?'syntax-keyword':'syntax-number';span.textContent=match[0];fragment.append(span);last=match.index+match[0].length}
  fragment.append(document.createTextNode(source.slice(last)));pre.replaceChildren(fragment);
 });
 document.querySelectorAll('.criterion .good,.criterion .bad').forEach(el=>el.setAttribute('aria-label',el.classList.contains('good')?'Criterio detectado':'Revisar criterio'));
 const menu=document.querySelector('#menu');menu.setAttribute('aria-expanded',String(document.querySelector('#side').classList.contains('open')));
}
polish();new MutationObserver(polish).observe(app,{childList:true,subtree:true});
document.querySelector('#menu').addEventListener('click',()=>document.querySelector('#menu').setAttribute('aria-expanded',String(document.querySelector('#side').classList.contains('open'))));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'){document.querySelector('#side').classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false');if(ev.target.id==='editor'){ev.target.dataset.tabExit='true'}}if(ev.key==='Tab'&&ev.target.id==='editor'&&ev.target.dataset.tabExit){ev.stopImmediatePropagation();delete ev.target.dataset.tabExit}},true);
document.addEventListener('click',ev=>{if(document.querySelector('#side').classList.contains('open')&&!ev.target.closest('#side,#menu')){document.querySelector('#side').classList.remove('open');document.querySelector('#menu').setAttribute('aria-expanded','false')}});
})();
