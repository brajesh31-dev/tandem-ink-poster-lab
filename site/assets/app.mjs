import {PAPER,PALETTE,initial,edit,swap,color,composite,hex} from './model.mjs?v=5cfb23f3c60ec26420d744b9337f7d59ac65f2b77266c63c2f6338eadae9cc78';
const $=s=>document.querySelector(s),menu=$('[data-menu]'),nav=$('[data-nav]');menu.hidden=false;menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.dataset.open=String(open)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.dataset.open==='true'){menu.setAttribute('aria-expanded','false');nav.dataset.open='false';menu.focus()}});
const bench=$('[data-bench]');
if(bench){
 let state=initial();const fields=['a','b','alphaA','alphaB','order','legend'],inputs=fields.map(key=>$('#'+key)),status=$('[data-status]'),layers=$('[data-layers]'),a=$('[data-layer-a]'),b=$('[data-layer-b]'),guide=$('[data-legend-group]');
 const title=id=>PALETTE.find(p=>p.id===id).title,rgb=c=>'RGB '+c.join(', ');
 function render(){
  const m=composite(state);for(const [i,key] of fields.entries()){if(key==='legend')inputs[i].checked=state[key];else inputs[i].value=String(state[key])}
  for(const [key,el,alpha] of [['a',a,state.alphaA],['b',b,state.alphaB]]){el.setAttribute('fill',hex(color(state[key])));el.setAttribute('fill-opacity',String(alpha/100))}
  const ordered=state.order==='ab'?[a,b]:[b,a];for(const el of ordered)layers.append(el);
  guide.dataset.active=String(state.legend);
  $('[data-alpha-a-value]').textContent=state.alphaA+'%';$('[data-alpha-b-value]').textContent=state.alphaB+'%';
  for(const [key,c] of Object.entries(m)){$('.receipts strong[data-metric-'+key+']').textContent=rgb(c)+' / '+hex(c);$('[data-swatch-'+key+']').setAttribute('fill',hex(c))}
  $('.receipts strong[data-metric-order]').textContent=state.order==='ab'?'B over A':'A over B';
  $('[data-summary]').textContent='A '+title(state.a)+' '+state.alphaA+'% · B '+title(state.b)+' '+state.alphaB+'% · '+(state.order==='ab'?'B on top':'A on top')+' · legend '+(state.legend?'on':'off')+'.';
 }
 function update(next,message){state=next;render();status.textContent=message}
 for(const [i,key] of fields.entries())inputs[i].addEventListener('input',()=>update(edit(state,key,key==='legend'?inputs[i].checked:key==='alphaA'||key==='alphaB'?Number(inputs[i].value):inputs[i].value),'Color proof changed.'));
 $('[data-swap]').addEventListener('click',()=>update(swap(state),'Layer stack reversed.'));$('[data-reset]').addEventListener('click',()=>update(initial(),'Original color proof restored.'));
 render();bench.hidden=false;
}
