// Real capture exploration only. The chord engine and audio remain in the app.
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const shapes=[...document.querySelectorAll('[data-shape]')];
const shapeImage=document.querySelector('#shape-image');
let request=0;
function selectShape(button,focus=false){
  const ticket=++request;
  shapes.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const src=shapeImage.src.replace(/caged-[caged]\.png$/,`caged-${button.dataset.shape}.png`);
  shapeImage.src=src;document.querySelector('#shape-link').href=src;
  document.querySelector('#shape-status').textContent=`${button.dataset.shape.toUpperCase()} ${button.querySelector('span').textContent} · ${button.dataset.frets}`;
  [...document.querySelectorAll('#string-readout strong')].forEach((e,i)=>e.textContent=button.dataset.frets.split(' ')[i]);
  if(!reduced.matches)shapeImage.animate([{opacity:.65,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'ease-out'});
  if(focus)button.focus();
  shapeImage.decode().catch(()=>{}).then(()=>{if(ticket===request)shapeImage.setAttribute('aria-busy','false')});
}
shapes.forEach((b,i)=>{b.addEventListener('click',()=>selectShape(b));b.addEventListener('keydown',e=>{let target;if(e.key==='ArrowRight')target=(i+1)%shapes.length;if(e.key==='ArrowLeft')target=(i-1+shapes.length)%shapes.length;if(e.key==='Home')target=0;if(e.key==='End')target=shapes.length-1;if(target!==undefined){e.preventDefault();selectShape(shapes[target],true)}})});
const tabs=[...document.querySelectorAll('[data-view]')];
function selectView(tab,focus=false){
 tabs.forEach(b=>{b.setAttribute('aria-selected',String(b===tab));b.tabIndex=b===tab?0:-1});
 const panel=document.querySelector('#instrument-panel');const image=panel.querySelector('img');
 image.src=new URL(`media/${tab.dataset.view}`,document.querySelector('#shape-link').href.replace(/media\/[^/]+$/,'')).href;
 image.alt=tab.dataset.caption;document.querySelector('#instrument-caption').textContent=tab.dataset.caption;
 panel.setAttribute('aria-labelledby',tab.id);if(focus)tab.focus();
 if(!reduced.matches)image.animate([{opacity:.7},{opacity:1}],{duration:220});
}
tabs.forEach((b,i)=>{b.addEventListener('click',()=>selectView(b));b.addEventListener('keydown',e=>{let n;if(['ArrowRight','ArrowLeft'].includes(e.key))n=1-i;if(e.key==='Home')n=0;if(e.key==='End')n=tabs.length-1;if(n!==undefined){e.preventDefault();selectView(tabs[n],true)}})});
document.querySelectorAll('[data-recording]').forEach(button=>{
 const frame=button.nextElementSibling;const stop=()=>{frame.replaceChildren();button.textContent=button.dataset.play;button.setAttribute('aria-pressed','false')};
 button.addEventListener('click',()=>{if(frame.firstChild){stop();return}const image=new Image();image.src=button.dataset.recording;image.alt=button.dataset.play;image.width=801;image.height=680;frame.replaceChildren(image);button.textContent=button.dataset.stop;button.setAttribute('aria-pressed','true')});
 button.closest('details').addEventListener('toggle',e=>{if(!e.target.open)stop()});
});
function revealHash(){if(!location.hash)return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{return}if(!target)return;for(let p=target.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true;target.scrollIntoView()}
window.addEventListener('hashchange',revealHash);revealHash();
if(!reduced.matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{transform:'translateY(16px)'},{transform:'translateY(0)'}],{duration:550,easing:'cubic-bezier(.2,.7,.2,1)'});observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-heading,.instrument-copy,.session-heading').forEach(e=>observer.observe(e))}
