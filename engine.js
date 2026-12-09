import {infernoLayouts} from './inferno-layouts.js?v=4';
export const colors = ['coral','blue','gold','mint','violet','pink','teal','orange','silver','lime','coral','navy','pink','pearl'];
export const symbols = ['●','◆','★','✚','⬟','♥','✦','▲','■','✿','●','✸','♥','◇'];
export const infernoNames=['Pressure test','Hard stop','Narrow escape','Crossfire','No shortcuts','Deadlock dance','The crucible','Point of no return','Red line','Last opening','Endgame','Inferno'];
export const infernoLevel=index=>structuredClone(infernoLayouts[index]);
export const nightmareNames=['No breathing room','Pressure chamber','Gridlock','Cold calculation','Exit strategy','The squeeze','Locked in','No second chances','Critical path','Pressure cooker','Last breath','Checkmate'];
export function nightmareLevel(index,brutal=false){
 const p=advancedLevel(0);p.name=nightmareNames[index];p.total=12;
 let blocks=structuredClone(p.home);
 blocks[1].h=3;blocks[1].gate.size=3;
 blocks[7].x=3;blocks[7].w=3;
 blocks.push({id:10,x:1,y:2,w:2,h:2,gate:{side:'top',at:1,size:2}});
 blocks.push({id:11,x:2,y:4,w:1,h:3,gate:{side:'bottom',at:2,size:1}});
 const order=brutal?[0,10,6,1,4,7,8,9,3,5,12,11,2,13]:[0,10,6,1,4,7,8,9,3,5,11,2];
 if(brutal){p.total=14;blocks.push({id:12,x:1,y:5,w:1,h:1,gate:{side:'bottom',at:0,size:2}});blocks.push({id:13,x:5,y:7,w:1,h:1,gate:{side:'bottom',at:5,size:1}});blocks[7].axis='x';blocks[11].axis='y';}
 for(const b of blocks)b.gate.unlock=b.id===10?0:b.id===12?9:order.indexOf(b.id);
 if(!brutal){blocks[4].frozen=3;blocks[2].frozen=7;}else{blocks[13].frozen=5;}
 const home=structuredClone(blocks),trail=[],seen=new Map();
 const key=s=>s.map(b=>`${b.x},${b.y}`).join(';');seen.set(key(blocks),0);
 let seed=8801+index*7919;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 let best=blocks,bestTrail=[],score=-1;
 for(let i=0;i<(brutal?60000:14000);i++){
  const b=blocks[Math.floor(rand()*blocks.length)],[dx,dy]=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(rand()*4)];
  const next=move(blocks,b.id,dx,dy,false,p);if(!next)continue;
  blocks=next;const k=key(blocks);
  if(seen.has(k)){const len=seen.get(k);trail.length=len;for(const [state,at] of seen)if(at>len)seen.delete(state);}
  else {trail.push({id:b.id,dx,dy});seen.set(k,trail.length);}
  if(brutal&&[0,10].some(id=>move(blocks,id,0,-1,true,p)?.length<blocks.length))continue;
  const distance=blocks.reduce((s,q)=>s+(brutal&&[0,10].includes(q.id)?5:1)*(Math.abs(q.x-home[q.id].x)+Math.abs(q.y-home[q.id].y)),0);
  if(distance>score){score=distance;best=blocks;bestTrail=structuredClone(trail);}
 }
 const solution=bestTrail.toReversed().map(m=>({id:m.id,dx:-m.dx,dy:-m.dy}));
 let state=home;
 for(const id of order){const b=state.find(b=>b.id===id),[dx,dy]=({top:[0,-1],bottom:[0,1],left:[-1,0],right:[1,0]})[b.gate.side];
  while(state.some(q=>q.id===id)){const next=move(state,id,dx,dy,true,p);if(!next)throw Error('Invalid nightmare witness');state=next;solution.push({id,dx,dy});}
 }
 return {...p,name:brutal?infernoNames[index]:p.name,home,blocks:best,trail:bestTrail,solution,seconds:brutal?90-index*2:Math.max(75,120-index*4),displacement:score};
}
export const names = ['First light','Cross paths','A little shuffle','Room to move','Color current','The exchange','Tight corners','Side by side','Traffic lights','Changing lanes','Full spectrum','One last dance'];
export const advancedNames = ['The courtyard','Around the bend','Close quarters','Break the ice','Patient passage','One by one','The bottleneck','Deep freeze','Chain reaction','The long way','Perfect order','The final jam'];
export const cells = b => b.cells || Array.from({length:b.w*b.h},(_,i)=>[i%b.w,Math.floor(i/b.w)]);
export function remainingLock(b, board, blocks, gate=false) {return Math.max(0,(gate?b.gate.unlock:b.frozen||0)-(board.total-blocks.length))||0;}
export function move(blocks, id, dx, dy, exits = true, board={width:6,height:6,walls:[],total:blocks.length}) {
  if (Math.abs(dx)+Math.abs(dy)!==1) return null;
  const b=blocks.find(b=>b.id===id); if(!b)return null;
  if((b.axis==='x'&&dy)||(b.axis==='y'&&dx))return null;
  if(remainingLock(b,board,blocks))return null;
  const n={...b,x:b.x+dx,y:b.y+dy};
  const width=board.width,height=board.height;
  if(n.x<0||n.y<0||n.x+n.w>width||n.y+n.h>height){
    const g=b.gate;
    const fits=(g.side==='top'&&dy===-1&&b.y===0&&b.x>=g.at&&b.x+b.w<=g.at+g.size)||(g.side==='bottom'&&dy===1&&b.y+b.h===height&&b.x>=g.at&&b.x+b.w<=g.at+g.size)||(g.side==='left'&&dx===-1&&b.x===0&&b.y>=g.at&&b.y+b.h<=g.at+g.size)||(g.side==='right'&&dx===1&&b.x+b.w===width&&b.y>=g.at&&b.y+b.h<=g.at+g.size);
    return exits&&fits&&!remainingLock(b,board,blocks,true)?blocks.filter(q=>q.id!==id):null;
  }
  const occupied=new Set((board.walls||[]).map(([x,y])=>`${x},${y}`));
  for(const q of blocks)if(q.id!==id)for(const [x,y] of cells(q))occupied.add(`${q.x+x},${q.y+y}`);
  if(cells(n).some(([x,y])=>occupied.has(`${n.x+x},${n.y+y}`)))return null;
  return blocks.map(q=>q.id===id?n:q);
}
export function advancedLevel(index){
  const board={width:6,height:8,walls:[[0,2],[0,3],[5,5],[5,6]],total:10};
  let blocks=[
    {id:0,x:1,y:0,w:2,h:2,gate:{side:'top',at:1,size:2}},
    {id:1,x:5,y:0,w:1,h:2,gate:{side:'right',at:0,size:2}},
    {id:2,x:3,y:6,w:2,h:2,gate:{side:'bottom',at:3,size:2}},
    {id:3,x:0,y:5,w:2,h:2,cells:[[0,0],[0,1],[1,1]],gate:{side:'left',at:5,size:2}},
    {id:4,x:3,y:0,w:2,h:2,gate:{side:'top',at:3,size:2}},
    {id:5,x:0,y:7,w:2,h:1,gate:{side:'bottom',at:0,size:2}},
    {id:6,x:0,y:0,w:1,h:2,gate:{side:'left',at:0,size:2}},
    {id:7,x:4,y:3,w:2,h:1,gate:{side:'right',at:3,size:1}},
    {id:8,x:5,y:4,w:1,h:1,gate:{side:'right',at:4,size:1}},
    {id:9,x:0,y:4,w:2,h:1,gate:{side:'left',at:4,size:1}}
  ];
  if(index>=3)blocks[4].frozen=index>=7?3:2;
  if(index>=4)blocks[5].gate.unlock=index>=8?5:3;
  if(index>=7)blocks[2].gate.unlock=4;
  if(index>=9)blocks[8].frozen=2;
  const home=structuredClone(blocks),trail=[];
  let seed=1967+index*919;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  let best=blocks,bestLength=0,bestScore=-1;
  for(let i=0;i<5000+index*300;i++){
    const b=blocks[Math.floor(rand()*blocks.length)],[dx,dy]=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(rand()*4)];
    const next=move(blocks,b.id,dx,dy,false,board);
    if(next){blocks=next;trail.push({id:b.id,dx,dy});const score=blocks.reduce((s,q)=>s+Math.abs(q.x-home[q.id].x)+Math.abs(q.y-home[q.id].y),0);if(score>bestScore){bestScore=score;best=blocks;bestLength=trail.length;}}
  }
  return {...board,blocks:best,home,trail:trail.slice(0,bestLength),name:advancedNames[index],seconds:360+index*20};
}
export function level(index){
  let seed=index+42; const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  let blocks=[
    {id:0,x:0,y:0,w:2,h:1,gate:{side:'top',at:0,size:2}},
    {id:1,x:4,y:0,w:2,h:2,gate:{side:'right',at:0,size:2}},
    {id:2,x:4,y:5,w:2,h:1,gate:{side:'bottom',at:4,size:2}},
    {id:3,x:0,y:3,w:1,h:2,gate:{side:'left',at:3,size:2}}
  ];
  if(index>=4)blocks.push({id:4,x:2,y:0,w:1,h:2,gate:{side:'top',at:2,size:1}});
  if(index>=8)blocks.push({id:5,x:2,y:5,w:1,h:1,gate:{side:'bottom',at:2,size:1}});
  const home=structuredClone(blocks),trail=[];
  for(let i=0;i<80+index*35;i++){
    const b=blocks[Math.floor(rand()*blocks.length)], [dx,dy]=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(rand()*4)];
    const next=move(blocks,b.id,dx,dy,false);if(next){blocks=next;trail.push({id:b.id,dx,dy});}
  }
  return {blocks,home,trail,name:names[index],seconds:180+index*15};
}

