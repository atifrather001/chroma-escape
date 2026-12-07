export const colors = ['coral','blue','gold','mint','violet','pink'];
export const symbols = ['●','◆','★','✚','⬟','♥'];
export const names = ['First light','Cross paths','A little shuffle','Room to move','Color current','The exchange','Tight corners','Side by side','Traffic lights','Changing lanes','Full spectrum','One last dance'];
export function move(blocks, id, dx, dy, exits = true) {
  if (Math.abs(dx)+Math.abs(dy)!==1) return null;
  const b=blocks.find(b=>b.id===id); if(!b)return null;
  const n={...b,x:b.x+dx,y:b.y+dy};
  if(n.x<0||n.y<0||n.x+n.w>6||n.y+n.h>6){
    const g=b.gate;
    const fits=(g.side==='top'&&dy===-1&&b.y===0&&b.x>=g.at&&b.x+b.w<=g.at+g.size)||(g.side==='bottom'&&dy===1&&b.y+b.h===6&&b.x>=g.at&&b.x+b.w<=g.at+g.size)||(g.side==='left'&&dx===-1&&b.x===0&&b.y>=g.at&&b.y+b.h<=g.at+g.size)||(g.side==='right'&&dx===1&&b.x+b.w===6&&b.y>=g.at&&b.y+b.h<=g.at+g.size);
    return exits&&fits?blocks.filter(q=>q.id!==id):null;
  }
  if(blocks.some(q=>q.id!==id&&n.x<q.x+q.w&&n.x+n.w>q.x&&n.y<q.y+q.h&&n.y+n.h>q.y))return null;
  return blocks.map(q=>q.id===id?n:q);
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
