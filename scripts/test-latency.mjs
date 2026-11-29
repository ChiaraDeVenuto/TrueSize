import { reason } from '../src/pipeline.js';
const profile = { height:'172', weight:'70', usualSize:'32', usualBrand:'Levis', targetSize:'34', wash:'no', notes:'' };
const chart = '30  waist 76-81, hip 94-99, inseam 81 (cm)\n32  waist 81-86, hip 99-104, inseam 81 (cm)\n34  waist 86-91, hip 104-109, inseam 81 (cm)\n36  waist 91-96, hip 109-114, inseam 81 (cm)';
const reviews = [
 {profile:'175cm 72kg, porta 32', verdict:'true-to-size', text:'La 32 sta bene in vita e sui fianchi, lunghezza perfetta.'},
 {profile:'180cm 78kg, porta 34', verdict:'runs-small', text:'La 34 mi tira sui fianchi dopo aver mangiato, la 36 sarebbe comoda.'},
 {profile:'170cm 66kg, porta 30', verdict:'runs-large', text:'La 30 era larga in vita, dopo due lavaggi è diventata comoda.'},
 {profile:'178cm 74kg, porta 32', verdict:'true-to-size', text:'Strech giusto, non deforma dopo il lavaggio in lavatrice.'},
];
for (let i=0;i<3;i++){
  const t=Date.now();
  const r = await reason({ product:'Levis 511 Slim Jeans', chart, reviews, profile, custom:false });
  console.log(`#${i+1} ${Date.now()-t}ms → ${r.recommendedSize} risk ${r.returnRisk}% conf ${r.confidence}% (${r.modelUsed})`);
}
