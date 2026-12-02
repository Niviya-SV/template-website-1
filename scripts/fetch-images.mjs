// Downloads real fashion photographs from Pexels into public/images/ and writes credits.
// Usage (Windows PowerShell):  $env:PEXELS_API_KEY="your_key"; npm run images
// Free key (1 minute): https://www.pexels.com/api/
import {mkdir,writeFile} from 'node:fs/promises';
const KEY=process.env.PEXELS_API_KEY;
if(!KEY){console.error('Set PEXELS_API_KEY first (free: https://www.pexels.com/api/).');process.exit(1)}
const JOBS=[
['hero-fashion','fashion model beige coat architecture','landscape'],
['blazer','woman beige blazer fashion','portrait'],
['black-dress','woman elegant black dress','portrait'],
['knitwear','woman cream knit sweater','portrait'],
['handbag','minimal leather handbag','portrait'],
['editorial-01','woman minimalist room sunlight fashion','portrait'],
['editorial-02','neutral outfit fashion editorial','portrait'],
['campaign-banner','fashion model walking architecture','landscape'],
['craftsmanship','tailoring fabric stitching close up','landscape']];
const used=new Set(),credits=[];
await mkdir('public/images',{recursive:true});
for(const [name,q,o] of JOBS){
 const r=await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&orientation=${o}&per_page=20`,{headers:{Authorization:KEY}});
 if(!r.ok){console.error(name,'search failed',r.status);continue}
 const p=(await r.json()).photos.find(x=>!used.has(x.id));
 if(!p){console.error(name,'no result for',q);continue}
 used.add(p.id);
 const img=await fetch(p.src.large2x);
 if(!img.ok){console.error(name,'download failed');continue}
 await writeFile(`public/images/${name}.jpg`,Buffer.from(await img.arrayBuffer()));
 credits.push(`${name}.jpg — Photo by ${p.photographer} on Pexels: ${p.url}`);
 console.log('✓',name,'←',p.photographer);
}
await writeFile('public/images/CREDITS.txt',credits.join('\n')+'\n');
console.log('Done. Open the site and swap any photo you do not like (keep the filename).');
