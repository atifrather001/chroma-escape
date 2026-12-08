import test from 'node:test';
import assert from 'node:assert/strict';
import {advancedLevel,move,cells,remainingLock} from '../engine.js';
const directions={top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0]};
test('all advanced levels have valid starts and a complete legal solution including locks',()=>{
 const starts=new Set();
 for(let i=0;i<12;i++){
  const p=advancedLevel(i);let b=p.blocks;starts.add(JSON.stringify(b));
  const occupied=new Set(p.walls.map(c=>c.join(',')));
  for(const q of b)for(const [x,y] of cells(q)){const X=q.x+x,Y=q.y+y;assert.ok(X>=0&&X<p.width&&Y>=0&&Y<p.height);const key=`${X},${Y}`;assert.ok(!occupied.has(key),`level ${i} overlap ${key}`);occupied.add(key);}
  for(const m of p.trail.toReversed()){b=move(b,m.id,-m.dx,-m.dy,false,p);assert.ok(b,`level ${i} reverse move`);}
  assert.deepEqual(b,p.home);
  while(b.length){let changed=false;for(const q of b){const next=move(b,q.id,...directions[q.gate.side],true,p);if(next){b=next;changed=true;break;}}assert.ok(changed,`level ${i} deadlock at exits`);}
 }
 assert.equal(starts.size,12);
});
test('L shapes allow occupancy in the notch, but reject collision with solid cells and walls',()=>{
 const b={id:0,x:1,y:1,w:2,h:2,cells:[[0,0],[0,1],[1,1]],gate:{side:'left',at:0,size:2}};
 const q={id:1,x:3,y:1,w:1,h:1,gate:{side:'right',at:1,size:1}};
 const p={width:6,height:8,walls:[],total:2};
 assert.ok(move([b,q],0,1,0,false,p));
 assert.equal(move([b,{...q,y:2}],0,1,0,false,p),null);
 assert.equal(move([b],0,1,0,false,{...p,walls:[[2,1]]}),null);
});
test('clears thaw blocks and unlock gates, while restoring a snapshot restores counters',()=>{
 const p=advancedLevel(8),before=p.home;
 const frozen=before.find(b=>b.frozen),locked=before.find(b=>b.gate.unlock);
 assert.equal(move(before,frozen.id,0,1,false,p),null);
 assert.equal(move(before,locked.id,...directions[locked.gate.side],true,p),null);
 const after=before.filter(b=>![0,1,6,7,9].includes(b.id));
 assert.equal(remainingLock(frozen,p,after),0);
 assert.equal(remainingLock(locked,p,after,true),0);
 assert.ok(move(after,locked.id,...directions[locked.gate.side],true,p));
 assert.ok(remainingLock(frozen,p,before)>0);
});
