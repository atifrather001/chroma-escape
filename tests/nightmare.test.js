import test from 'node:test';
import assert from 'node:assert/strict';
import {nightmareLevel,move,cells} from '../engine.js';
import {secondsLeft,penalize} from '../timer.js';
test('every Nightmare layout is densely packed, valid, unique and has a legal complete solution',()=>{
 const starts=new Set();
 for(let i=0;i<12;i++){
  const p=nightmareLevel(i);let state=p.blocks;starts.add(JSON.stringify(state));
  const occupied=new Set(p.walls.map(c=>c.join(',')));
  for(const b of state)for(const [dx,dy] of cells(b)){const x=b.x+dx,y=b.y+dy;assert.ok(x>=0&&x<p.width&&y>=0&&y<p.height);const key=`${x},${y}`;assert.ok(!occupied.has(key));occupied.add(key);}
  assert.equal(state.length,12);assert.equal(occupied.size-p.walls.length,35);
  assert.ok(p.seconds>=76&&p.seconds<=120);
  for(const m of p.solution){state=move(state,m.id,m.dx,m.dy,true,p);assert.ok(state,`invalid solution for level ${i+1}`);}
  assert.equal(state.length,0);
 }assert.equal(starts.size,12);
});
test('ordered exits reject premature clears',()=>{const p=nightmareLevel(0);const b=p.home.find(b=>b.id===6);assert.equal(move(p.home,b.id,-1,0,true,p),null);const state=p.home.filter(b=>![0,10].includes(b.id));assert.ok(move(state,b.id,-1,0,true,p));});
test('strict timer catches elapsed time, clamps expiry, and deducts undo penalties',()=>{
 const deadline=100000;assert.equal(secondsLeft(deadline,40000),60);assert.equal(secondsLeft(deadline,100001),0);assert.equal(secondsLeft(penalize(deadline,5),40000),55);assert.equal(secondsLeft(deadline,99001),1);assert.equal(secondsLeft(penalize(deadline,5),98000),0);
});
