import assert from 'node:assert/strict';import {PAPER,PALETTE,initial,edit,swap,composite,hex} from '../src/model.mjs';
const palette={violet:[98,73,190],yolk:[244,206,67],navy:[31,35,72],coral:[222,104,99]},paper=[245,239,218];
assert.deepEqual(PAPER,paper);assert.deepEqual(Object.fromEntries(PALETTE.map(p=>[p.id,p.rgb])),palette);
let cases=0,halfTies=0;
const rounding=(n,d)=>{if(n%d===d/2)halfTies++;return Number((BigInt(n)+BigInt(d)/2n)/BigInt(d))};
for(const [a,ca] of Object.entries(palette))for(const [b,cb] of Object.entries(palette))for(let A=0;A<=100;A++)for(let B=0;B<=100;B++)for(const order of ['ab','ba']){
 const s={a,b,alphaA:A,alphaB:B,order,legend:true},m=composite(s);
 const onlyA=paper.map((p,i)=>rounding(p*(100-A)+ca[i]*A,100)),onlyB=paper.map((p,i)=>rounding(p*(100-B)+cb[i]*B,100));
 // Independent expanded weights: background, lower and upper each contribute directly.
 const overlap=paper.map((p,i)=>rounding(p*(100-A)*(100-B)+ca[i]*A*(order==='ab'?100-B:100)+cb[i]*B*(order==='ab'?100:100-A),10000));
 assert.deepEqual(m,{paper,a:onlyA,b:onlyB,overlap});assert.deepEqual(composite({...s,legend:false}),m);assert.equal(swap(s).order,order==='ab'?'ba':'ab');cases++}
assert.equal(hex([0,15,255]),'#000FFF');assert.equal(edit(initial(),'alphaA',-4).alphaA,0);assert.equal(edit(initial(),'alphaB',999).alphaB,100);assert.equal(edit(initial(),'a','invalid').a,'violet');assert.equal(edit(initial(),'order','invalid').order,'ab');console.log('PASS '+cases+' exhaustive palette/opacity/order RGB oracle cases, '+halfTies+' exact channel half-tie checks, legend-invariance and bounds.');
