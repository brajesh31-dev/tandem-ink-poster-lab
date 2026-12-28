export const PAPER=Object.freeze([245,239,218]);
export const PALETTE=Object.freeze([{id:'violet',title:'Violet',rgb:[98,73,190]},{id:'yolk',title:'Yolk yellow',rgb:[244,206,67]},{id:'navy',title:'Inky navy',rgb:[31,35,72]},{id:'coral',title:'Warm coral',rgb:[222,104,99]}].map(p=>Object.freeze({...p,rgb:Object.freeze(p.rgb)})));
const known=id=>PALETTE.some(p=>p.id===id),clamp=v=>Number.isFinite(v)?Math.max(0,Math.min(100,Math.round(v))):100;
export function initial(){return {a:'violet',b:'yolk',alphaA:70,alphaB:60,order:'ab',legend:true}}
export function edit(s,key,v){if(['a','b'].includes(key))return known(v)?{...s,[key]:v}:s;if(['alphaA','alphaB'].includes(key))return {...s,[key]:clamp(v)};if(key==='order')return ['ab','ba'].includes(v)?{...s,order:v}:s;if(key==='legend')return {...s,legend:!!v};return s}
export function swap(s){return {...s,order:s.order==='ab'?'ba':'ab'}}
export const color=id=>PALETTE.find(p=>p.id===id).rgb;

// Work with integer numerators for percent alpha; round once at each final region.
// Opaque background and equal per-channel denominator prevent floating half-tie drift.
const over=(source,alpha,base,denominator)=>source.map((v,i)=>v*alpha*denominator+base[i]*(100-alpha));
const round=(numerators,denominator)=>numerators.map(n=>Math.floor((n+denominator/2)/denominator));
export function composite(s){
 const a=color(s.a),b=color(s.b),aOnly=over(a,s.alphaA,PAPER,1),bOnly=over(b,s.alphaB,PAPER,1);
 const overlap=s.order==='ab'?over(b,s.alphaB,aOnly,100):over(a,s.alphaA,bOnly,100);
 return {paper:[...PAPER],a:round(aOnly,100),b:round(bOnly,100),overlap:round(overlap,10000)}
}
export const hex=rgb=>'#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
