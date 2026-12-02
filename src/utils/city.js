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
export function randomCity(cols=16, rows=10) { const a=freshCity(cols,rows); const put=(x,y,t)=>{if(x>=0&&x<cols&&y>=0&&y<rows)a[y*cols+x]=t}; for(let x=0;x<cols;x++) { if(x%4===1)put(x,rows-2,'road'); if(x%5===0)put(x,rows-1,'tree'); } for(let x=1;x<cols;x+=3){put(x,rows-3,'house');if(x+1<cols)put(x+1,rows-3,'tree'); if(x%2)put(x,rows-4,'tower');} for(let x=3;x<cols;x+=6)put(x,rows-2,'lamp'); if(rows>7){for(let x=2;x<cols-2;x++)put(x,Math.floor(rows*.65),'river'); for(let x=1;x<cols-1;x+=4)put(x,rows-3,'factory');} return a; }
