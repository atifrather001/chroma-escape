import {nightmareLevel,infernoNames} from './engine.js';
import {writeFileSync} from 'node:fs';
const layouts=[],seen=new Set();
for(let i=0;i<12;i++){
 let found=false;
 for(let attempt=0;attempt<40;attempt++){
  const p=nightmareLevel(i+attempt*12,true),key=JSON.stringify(p.blocks);
  if(seen.has(key))continue;
  seen.add(key);p.name=infernoNames[i];p.seconds=90-i*2;layouts.push(p);found=true;break;
 }
 if(!found)throw Error('Could not find a unique board');
 console.log(`Prepared unique level ${i+1}`);
}
writeFileSync(new URL('./inferno-layouts.js',import.meta.url),'// Generated original layouts and legal solution witnesses.\nexport const infernoLayouts='+JSON.stringify(layouts)+';\n');
