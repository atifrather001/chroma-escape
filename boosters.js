import {colors,remainingLock} from './engine.js?v=4';
export function useBooster(blocks,id,type,board){
 const block=blocks.find(b=>b.id===id);if(!block)return null;
 if(type==='hammer'&&remainingLock(block,board,blocks)>0)return blocks.map(b=>b.id===id?{...b,frozen:b.frozen-1}:b);
 if(type==='hammer'||type==='rocket')return blocks.filter(b=>b.id!==id);
 if(type==='vacuum')return blocks.filter(b=>colors[b.id]!==colors[id]);
 return null;
}
