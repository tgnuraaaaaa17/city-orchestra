export const TOOLS = [
  ['house','House','⌂','#ffbf75'],['tower','Tower','▥','#91a9ff'],['tree','Tree','♣','#78d7a0'],['river','River','〰','#59c6e8'],['road','Road','▤','#9b9da7'],['lamp','Lamp','♧','#ffe58a'],['bird','Bird','⌁','#e9a7ff'],['factory','Factory','▰','#ff8b79'],['park','Fountain','✳','#88e9dc'],['erase','Eraser','⌫','#abb5c2']
];
export const WEATHER = { Sunny:'major', Rain:'minor pentatonic', Snow:'lydian', Storm:'minor', Fog:'whole tone' };
export const SCALES = { Sunny:[0,2,4,5,7,9,11],Rain:[0,3,5,7,10],Snow:[0,2,4,6,7,9,11],Storm:[0,2,3,5,7,8,10],Fog:[0,2,4,6,8,10] };
export const DAYS = ['Dawn','Day','Sunset','Night'];
export const freshCity = (cols=16, rows=10) => Array.from({length:cols*rows},()=>null);
export function noteFor(row, rows, weather, time='Day') { const scale=SCALES[weather]||SCALES.Sunny; const idx=Math.round((rows-1-row)/(rows-1)*15); const octave=Math.floor(idx/scale.length); const semi=scale[idx%scale.length]; const base=time==='Night'?48:time==='Dawn'?55:time==='Sunset'?52:60; return base+semi+octave*12; }
export function encodeCity(city, cols, rows, weather, time, bpm) { const raw=JSON.stringify({c:cols,r:rows,w:weather,t:time,b:bpm,g:city}); return btoa(unescape(encodeURIComponent(raw))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,''); }
export function decodeCity(hash) { try { const x=hash.replace(/^#city=/,'').replaceAll('-','+').replaceAll('_','/'); return JSON.parse(decodeURIComponent(escape(atob(x)))); } catch { return null; } }
export function randomCity(cols=16, rows=10) {
  const city=freshCity(cols,rows),rand=n=>Math.floor(Math.random()*n),put=(x,y,type)=>{if(x>=0&&x<cols&&y>=0&&y<rows&&!city[y*cols+x])city[y*cols+x]=type};
  const roadY=rows-2,riverY=rows>8?Math.max(3,Math.min(rows-4,Math.round(rows*(.52+Math.random()*.13)))):-1;
  // A continuous road gives the little cars a route across the whole town.
  for(let x=0;x<cols;x++)put(x,roadY,'road');
  // A gently winding river changes its course from city to city.
  if(riverY>1&&cols>6){let y=riverY;for(let x=1;x<cols-1;x++){if(x%4===0)y=Math.max(2,Math.min(roadY-2,y+(Math.random()<.5?-1:1)));put(x,y,'river')}}
  // Vary the skyline, parks, lamps and trees while keeping roads and water clear.
  for(let y=1;y<rows;y++)for(let x=0;x<cols;x++){
    if(y===roadY||city[y*cols+x])continue;
    const nearRiver=riverY>0&&Math.abs(y-riverY)<=1;
    const roll=Math.random();
    if(y===roadY-1){if(roll<.36)put(x,y,Math.random()<.58?'house':'tower');else if(roll<.58)put(x,y,'tree');else if(roll<.68)put(x,y,'lamp')}
    else if(nearRiver){if(!nearRiver||roll<.24)put(x,y,roll<.12?'park':'tree')}
    else if(roll<.17)put(x,y,'house');else if(roll<.28)put(x,y,'tower');else if(roll<.43)put(x,y,'tree');else if(roll<.49)put(x,y,'park');else if(roll<.54)put(x,y,'factory');else if(roll<.59)put(x,y,'lamp');
  }
  // Small airborne details make each arrangement feel inhabited.
  const birdCount=Math.max(1,Math.floor(cols/7));for(let i=0;i<birdCount;i++){const x=rand(cols),y=rand(Math.max(2,Math.floor(rows*.4)));if(!city[y*cols+x])put(x,y,'bird')}
  return city;
}
