const test=require('node:test');
const assert=require('node:assert/strict');
const {progress,empty,parse,lessons,tough}=require('../academy');
const s=(r='11111',extra={})=>({index:0,assist:false,start:1000,end:181000,results:[...r].map(Number),reward:'Premio',distractions:'',notes:'',calm:true,stopped:false,...extra});
test('Nessuna promozione col tempo o una sola sessione',()=>{
 assert.equal(progress([]).index,0); assert.equal(progress([s()]).index,0);
});
test('7/10 resta, 8/10 passa, nessun trascinamento',()=>{
 assert.equal(progress([s('10101'),s('11110')]).index,0);
 assert.deepEqual(progress([s('10111'),s('10111')]),progress([s(),s()]));
 assert.equal(progress([s(),s()]).index,1);
 assert.equal(progress([s(),s()]).score,0);
});
test('Finestra mobile',()=>{
 assert.equal(progress([s('10101'),s('10101'),s('11110')]).score,7);
 assert.equal(progress([s('10101'),s('10101'),s()]).index,1);
});
test('Stress, pausa, ripasso senza penalità',()=>{
 for(const a of [s('11111',{calm:false}),s('11',{stopped:true}),s('00',{stopped:true}),s('01010')]){
  let rows=[s(),a];assert.equal(progress(rows).assist,true);
  assert.equal(progress(rows).score,5);
  rows.push(s('10101',{assist:true}));assert.equal(progress(rows).assist,true);
  rows.push(s('11011',{assist:true}));assert.equal(progress(rows).assist,false);
  assert.equal(progress(rows).index,0);assert.equal(progress(rows).score,5);
  rows.push(s());assert.equal(progress(rows).index,1);
 }
});
test('Stop a due consecutive o tre difficoltà',()=>{
 assert.ok(tough([1,0,0]));assert.ok(tough([0,1,0,1,0]));assert.ok(!tough([1,0,1,0]));
});
test('Percorso intero e mantenimento',()=>{
 const rows=[];
 lessons.forEach((_,index)=>{assert.equal(progress(rows).index,index); rows.push(s('11011',{index}),s('10111',{index}))});
 assert.equal(progress(rows).done,true);assert.equal(progress(rows).index,12);
 const d={...empty(),sessions:rows};assert.deepEqual(parse(JSON.stringify(d)),d);
});
test('Rifiuta JSON non valido o dati incoerenti',()=>{
 for(const v of [null,{},'x',{version:9},{checks:[3]},{sessions:[s('111111')]},{draft:s('00',{index:1})},{sessions:[s('11111',{index:4})]},{walks:[{}]},{sessions:[s('00111')]}]){
 assert.throws(()=>parse(JSON.stringify(v?.sessions||v?.checks||v?.draft||v?.walks?{...empty(),...v}:v)))}
});
