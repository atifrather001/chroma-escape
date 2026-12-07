import test from 'node:test';
import assert from 'node:assert/strict';
import {level,move} from '../engine.js';
test('all 12 puzzles can be reversed to their exits and completely cleared',()=>{
 for(let i=0;i<12;i++){const p=level(i);let b=p.blocks;for(const m of p.trail.toReversed()){b=move(b,m.id,-m.dx,-m.dy,false);assert.ok(b);}assert.deepEqual(b,p.home);for(const block of p.home){const [dx,dy]=({top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0]})[block.gate.side];b=move(b,block.id,dx,dy);assert.ok(b);}assert.equal(b.length,0);}
});
test('blocks cannot overlap, exit through the wrong wall, or move diagonally',()=>{const p=level(0).home;assert.equal(move(p,0,-1,0),null);assert.equal(move(p,0,1,1),null);const a=[{...p[0],x:2,y:0},p[1]];assert.equal(move(a,0,1,0),null);});
test('all starts are deterministic, in bounds, and distinct',()=>{const starts=new Set();for(let i=0;i<12;i++){const p=level(i);assert.deepEqual(p,level(i));starts.add(JSON.stringify(p.blocks));for(const b of p.blocks){assert.ok(b.x>=0&&b.y>=0&&b.x+b.w<=6&&b.y+b.h<=6);for(const q of p.blocks)if(b.id!==q.id)assert.ok(b.x+b.w<=q.x||q.x+q.w<=b.x||b.y+b.h<=q.y||q.y+q.h<=b.y);}}assert.equal(starts.size,12);});
