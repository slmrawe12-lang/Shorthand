const assert=require('node:assert/strict');
const {decode,starter}=require(process.argv[2]);
const convert=t=>t.points.map(v=>({x:200+(v.x-100)*124/88,y:562+(v.y-164)*124/88}));
for(const t of starter)assert.equal(decode(convert(t),[])?.text,t.label);
assert.equal(decode([{x:0,y:0}],[]),null);
const personal=[{label:'A',points:[{x:100,y:164},{x:144,y:120},{x:188,y:164}]},{label:'B',points:[{x:100,y:164},{x:144,y:208},{x:188,y:164}]}];
const a=convert(personal[0]),b=convert(personal[1]).map(p=>({...p,x:p.x+124}));
assert.equal(decode([...a,...b.slice(1)],personal)?.text,'AB');
console.log('10 synthetic recognition checks passed');
