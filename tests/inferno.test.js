import test from 'node:test';
import assert from 'node:assert/strict';
import {infernoLevel,move,cells,remainingLock} from '../engine.js';
import {useBooster} from '../boosters.js';
import {frozenSecondsLeft} from '../timer.js';
test('all Inferno boards have 14 pieces, seven empty cells and legal unassisted solutions',()=>{
 const starts=new Set();for(let i=0;i<12;i++){const p=infernoLevel(i);let b=p.blocks;starts.add(JSON.stringify(b));const occupied=new Set(p.walls.map(c=>c.join(',')));
 for(const q of b)for(const [dx,dy] of cells(q)){const x=q.x+dx,y=q.y+dy;assert.ok(x>=0&&x<p.width&&y>=0&&y<p.height);const key=`${x},${y}`;assert.ok(!occupied.has(key));occupied.add(key);}
 assert.equal(b.length,14);assert.equal(p.width*p.height-occupied.size,7);
 for(const q of b)for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){const next=move(b,q.id,dx,dy,true,p);assert.ok(!next||next.length===b.length,'no immediate exit');}
 for(const m of p.solution){b=move(b,m.id,m.dx,m.dy,true,p);assert.ok(b,`level ${i+1}`);}assert.equal(b.length,0);
 }assert.equal(starts.size,12);
});
test('arrow blocks reject perpendicular moves',()=>{const p=infernoLevel(0);assert.equal(move(p.home,7,0,1,false,p),null);assert.equal(move(p.home,11,1,0,false,p),null);});
test('hammer thaws ice, rocket removes a chosen block, vacuum clears both matching blocks',()=>{
 const p=infernoLevel(0),b=p.blocks;
 const thawed=useBooster(b,13,'hammer',p);assert.equal(thawed.length,14);assert.equal(remainingLock(thawed.find(q=>q.id===13),p,thawed),4);assert.equal(remainingLock(b.find(q=>q.id===13),p,b),5);
 const rocket=useBooster(b,13,'rocket',p);assert.equal(rocket.length,13);assert.ok(!rocket.some(q=>q.id===13));
 const vacuum=useBooster(b,0,'vacuum',p);assert.equal(vacuum.length,12);assert.ok(!vacuum.some(q=>q.id===0||q.id===10));
 assert.equal(useBooster(b,8,'hammer',p).length,13);assert.equal(useBooster(b,99,'rocket',p),null);assert.equal(useBooster(b,8,'invalid',p),null);
});
test('freeze holds the display for ten seconds then resumes, without unlimited extra time',()=>{
 const deadline=100000+10000,freezeUntil=50000;
 assert.equal(frozenSecondsLeft(deadline,freezeUntil,40000),60);assert.equal(frozenSecondsLeft(deadline,freezeUntil,49000),60);assert.equal(frozenSecondsLeft(deadline,freezeUntil,51000),59);assert.equal(frozenSecondsLeft(deadline,freezeUntil,111000),0);
});
