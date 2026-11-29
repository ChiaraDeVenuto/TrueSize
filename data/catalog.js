// DATASET SEED — 72 review sintetiche di fit scritte per il demo (nessuna review reale è stata copiata)

export const CATALOG = [
  {
    id: "anouk-kurta-set-meher",
    name: "Meher Printed Kurta with Palazzo Set",
    brand: "Anouk",
    gender: "women",
    category: "Women · Kurta Set",
    price: 1299,
    mrp: 2999,
    palette: ["#E4B95B", "#2E4A62"],
    sizeChart: "S   chest 86-91,  waist 71-76,  shoulder 39,   hip 91-96,  length 96 (cm)\nM   chest 91-96,  waist 76-81,  shoulder 40,   hip 96-101, length 97 (cm)\nL   chest 96-101, waist 81-86,  shoulder 41.5, hip 101-106, length 98 (cm)\nXL  chest 101-106, waist 86-91, shoulder 43,   hip 106-111, length 99 (cm)",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: false,
    materialNote: "georgette non stretch, si accorcia ~3% al primo lavaggio",
    reviews: [
      { id: "r1", text: "Preso la S per abitudine: la vita era giusta ma tiravano le spalle quando alzavo le braccia. Se hai le spalle larghe, taglia in su.", profile: "162cm 55kg, di solito S/M in Zara", verdict: "runs-small", rating: 3 },
      { id: "r2", text: "Lavato in lavatrice a 30 gradi, dopo due lavi il kurta è sceso più largo: la vita non tiene più e il petto ciondola. Tra due taglie prendi la più piccola.", profile: "168cm 60kg, L abituale Forever 21", verdict: "runs-large", rating: 4 },
      { id: "r3", text: "Fedele alla guida del brand. La M calza esattamente come la M di Fabindia, lunghezza fino al ginocchio come in foto.", profile: "166cm 59kg, M di routine", verdict: "true-to-size", rating: 5 },
      { id: "r4", text: "Nella L le spalle erano troppo strette sul tronco e il tessuto tirava sul busto. Ho cambiato in XL e ora sta come un guanto.", profile: "172cm 70kg, prende L di solito", verdict: "runs-small", rating: 2 },
      { id: "r5", text: "Se sei copiosa al petto la S schiaccia forte. Sulla mia taglia 36/38 la M è comoda, il petto respira.", profile: "158cm 50kg, 36 IT", verdict: "runs-small", rating: 3 },
      { id: "r6", text: "Il palazzo elasticizzato sta largo in vita anche nella M, la tunica invece è perfetta. Mezzo mix, non un problema grosso ma sappilo.", profile: "170cm 63kg, M in Anouk", verdict: "runs-large", rating: 4 },
      { id: "r7", text: "True to size, shoulders sit right on me and the length is exactly knee-length like the photos. Cotton-lined, no transparency.", profile: "164cm 57kg UK10", verdict: "true-to-size", rating: 5 },
      { id: "r8", text: "Sono 155cm: la S mi arriva al polpaccio, non al ginocchio come in catalogo. Tutto il resto della taglia è corretto.", profile: "155cm 49kg, S Anouk", verdict: "true-to-size", rating: 3 },
      { id: "r9", text: "Lavaggio a mano e asciugatura piatta: si è ritirato mezzo centimetro, ora le maniche finiscono prima del polso. Valluta una taglia su.", profile: "167cm 58kg, M di solito", verdict: "runs-small", rating: 3 },
      { id: "r10", text: "Sono alta e il corpo lungo: la L copre bene i fianchi, la M mi sembrava un top. Consigliata la L se superi i 170cm.", profile: "178cm 68kg, L in Indian Wear", verdict: "true-to-size", rating: 4 },
      { id: "r11", text: "Spalle ok ma il collo era rigido, dopo il secondo lavaggio si è allargato e ora entra comodo. All'inizio tirava.", profile: "160cm 52kg, S snug fit", verdict: "runs-small", rating: 4 },
      { id: "r12", text: "English: fits loose through the waist after wash, I sized down to S and it's now perfect. Fabric gets softer, not tighter.", profile: "169cm 56kg UK10, usually M", verdict: "runs-large", rating: 4 }
    ]
  },
  {
    id: "levis-511-slim-men",
    name: "511 Slim Fit Jeans",
    brand: "Levis",
    gender: "men",
    category: "Men · Slim Jeans",
    price: 2199,
    mrp: 3999,
    palette: ["#1F3A5F", "#8FA8BF"],
    sizeChart: "30  waist 76-80,  hip 94-98,  thigh 55, inseam 81 (cm)\n32  waist 81-85,  hip 99-103, thigh 57, inseam 81 (cm)\n34  waist 86-90,  hip 104-108, thigh 59, inseam 81 (cm)\n36  waist 91-95,  hip 109-113, thigh 61, inseam 81 (cm)",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: true,
    materialNote: "denim 99% cotone 1% elastica, perde ~0.5cm in lavaggio a freddo",
    reviews: [
      { id: "r1", text: "I take my usual 32 but the thighs and seat were tight, hard to sit down. The 34 was roomy in the waist. These run small.", profile: "180cm 78kg, waist 32 usually", verdict: "runs-small", rating: 3 },
      { id: "r2", text: "Dopo due lavi a freddo la vita si è allargata di quasi un centimetro, ora mi serve la cintura. Prendi la taglia della vita reale.", profile: "176cm 72kg, taglia 30", verdict: "runs-large", rating: 4 },
      { id: "r3", text: "Fedele: la 32 come la mia solita 32, vita comoda e gamba slim vera, non attillata. Inseam 81 giusto sui 178cm.", profile: "178cm 74kg, 32 di default", verdict: "true-to-size", rating: 5 },
      { id: "r4", text: "Fianchi e sedere stretti nella 32, ho dovuto passare alla 34. Se sei tra due taglie, questa linea slim scende.", profile: "183cm 80kg, 32-34", verdict: "runs-small", rating: 2 },
      { id: "r5", text: "Il ginocchio mi tira quando mi siedo o mi piego: per una persona con polpacci grossi la 34 è quella giusta, anche se la vita va larga.", profile: "175cm 76kg, polpacci larghi", verdict: "runs-small", rating: 3 },
      { id: "r6", text: "True to size for me, waist fits without a belt and the hem stacks nicely over the sneakers. Slim but not skinny.", profile: "171cm 66kg UK30", verdict: "true-to-size", rating: 5 },
      { id: "r7", text: "English: after wash they got slightly tighter at the hips, not looser. I'd size up if you're between 34 and 36.", profile: "185cm 84kg, 36 usually", verdict: "runs-small", rating: 3 },
      { id: "r8", text: "Largo in vita, giusto sui fianchi: se hai il bacino stretto la 36 ciondola e serve cintura. Io con la 34 sto bene.", profile: "179cm 70kg, bacino stretto", verdict: "runs-large", rating: 4 },
      { id: "r9", text: "Mia figlia mi ha preso la 30: stretta sul sedere per la prima settimana, poi si è tessuta e ora va bene. All'inizio tirava.", profile: "168cm 63kg, 30 su uomo", verdict: "runs-small", rating: 3 },
      { id: "r10", text: "Lunghezza perfetta per i 174cm, non devo rifilare. Vita 32 esatta come riportata nella tabella.", profile: "174cm 71kg, 32 comfort", verdict: "true-to-size", rating: 5 },
      { id: "r11", text: "Ho lavato a 40 gradi per errore: si sono ritirati 1cm sull'inseam, ora sono corti. Lavare a freddo e non in asciugatrice.", profile: "181cm 77kg, 32 regular", verdict: "runs-small", rating: 2 },
      { id: "r12", text: "Più largo del mio 511 vecchio: questa versione ha vita alta e scende largo in vita, ma i fianchi sono stretti. Strano mix.", profile: "177cm 69kg UK32", verdict: "runs-large", rating: 3 }
    ]
  },
  {
    id: "herenow-cotton-tee",
    name: "Men Solid Pure Cotton Crew-Neck T-Shirt",
    brand: "HERE&NOW",
    gender: "men",
    category: "Men · T-Shirt",
    price: 449,
    mrp: 1299,
    palette: ["#C7452F", "#F2E9DE"],
    sizeChart: "S   chest 88-93,  neck 37,   sleeve 19, length 68 (cm)\nM   chest 94-99,  neck 38.5, sleeve 20, length 70 (cm)\nL   chest 100-105, neck 40,   sleeve 21, length 72 (cm)\nXL  chest 106-111, neck 41.5, sleeve 22, length 74 (cm)",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: false,
    materialNote: "100% cotone 180 gsm, restringe 2% in lunghezza al primo lavaggio",
    reviews: [
      { id: "r1", text: "Spalle strette nella M: il collo entrava a stento e il tessuto tirava sulle braccia. La L ha la vestibilità giusta.", profile: "174cm 70kg, M solito", verdict: "runs-small", rating: 2 },
      { id: "r2", text: "Lavato a 30 gradi, dopo il terzo lavaggio è diventato più largo in vita e le maniche sono rimaste uguali. Se sei tra due, prendi la S.", profile: "169cm 64kg, S in tees", verdict: "runs-large", rating: 4 },
      { id: "r3", text: "Perfetta la L, lunghezza copre la cintura senza sembrare un vestito. Cotone spesso, non si vede sotto.", profile: "182cm 80kg, L routine", verdict: "true-to-size", rating: 5 },
      { id: "r4", text: "English: true to size, chest and shoulders exactly as the chart. I'm broad-shouldered and the L doesn't pull.", profile: "186cm 85kg, broad shoulders", verdict: "true-to-size", rating: 5 },
      { id: "r5", text: "La M sulle mie 58kg è un po' sacconcella, ma non tirava da nessuna parte. Per un fit slim conviene la S.", profile: "170cm 58kg, S-M", verdict: "runs-large", rating: 3 },
      { id: "r6", text: "Sul tronco corto la L è corta di 2cm rispetto alle altre marche, ma il petto è comodo. Compra la tua taglia solita.", profile: "166cm 67kg, L in Fabindia", verdict: "true-to-size", rating: 4 },
      { id: "r7", text: "Ho preso la XL per le spalle larghe e il collo ora sta bene, il corpo però ciondola. Meglio L se non sei atleta.", profile: "178cm 75kg, spalle 48cm", verdict: "runs-large", rating: 3 },
      { id: "r8", text: "Dopo sei lavi si è ritirato sulla lunghezza, ora sta a metà collo. Non oltre i 30 gradi.", profile: "173cm 69kg, UK38", verdict: "runs-small", rating: 3 },
      { id: "r9", text: "Vita dritta, non attillata. La M copre il mio addome senza stringere, ottima se hai la pancia.", profile: "171cm 78kg, corporatura rotonda", verdict: "true-to-size", rating: 5 },
      { id: "r10", text: "English: neck opening is snug, I wear XL for the shoulders and it fits well everywhere else. Chart is accurate.", profile: "184cm 88kg, takes XL", verdict: "true-to-size", rating: 4 },
      { id: "r11", text: "Corto sulle braccia: nella S il bavero finisce troppo in alto su 163cm, ma il petto è a misura. Non scende grande.", profile: "163cm 60kg, S", verdict: "true-to-size", rating: 3 },
      { id: "r12", text: "All'aperto tirava sulle spalle al primo indosso, dopo un giorno di uso si è aperto. Se sei al limite, la taglia su è più sicura.", profile: "176cm 72kg, M stretta", verdict: "runs-small", rating: 4 }
    ]
  },
  {
    id: "nike-revolution-w",
    name: "Revolution 7 Running Shoes",
    brand: "Nike",
    gender: "women",
    category: "Women · Sneakers",
    price: 3495,
    mrp: 4995,
    palette: ["#111111", "#E8E8E8"],
    sizeChart: "UK 5  | IN 5   | EU 37.5 | foot length 23.5 cm\nUK 6  | IN 6   | EU 38.5 | foot length 24.1 cm\nUK 7  | IN 7   | EU 40   | foot length 25.0 cm\nUK 8  | IN 8   | EU 41   | foot length 25.9 cm",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: true,
    materialNote: "tomaia sintetica mesh non stretch, punta stretta tipica Nike",
    reviews: [
      { id: "r1", text: "Fit tight across the forefoot on the UK 6, my toes touched the front while running. The UK 7 gave the right thumb space.", profile: "foot length 24 cm, UK6 normally", verdict: "runs-small", rating: 3 },
      { id: "r2", text: "English: true to size, I'm a UK 7 and it matches my Pegasus. Snug heel, roomy toe box after a week.", profile: "167cm 61kg, UK7", verdict: "true-to-size", rating: 5 },
      { id: "r3", text: "Stretto sull'avampiede: il piede alto sotto il collo del piede spinge la tomaia. Consiglio una taglia in su per chi ha il dorso alto.", profile: "160cm 54kg, dorso alto, UK5", verdict: "runs-small", rating: 2 },
      { id: "r4", text: "Misura esatta in cm: 24.3cm di piede e la UK6 è stata quella giusta, non serve scendere. La guida è affidabile.", profile: "foot length 24.3 cm", verdict: "true-to-size", rating: 5 },
      { id: "r5", text: "Ho preso la UK7 come al solito: comoda, ma dopo 10km il mesh si è aperto e ora è larga. All'inizio era attillata.", profile: "172cm 66kg, UK7 Nike", verdict: "runs-large", rating: 4 },
      { id: "r6", text: "Stretta sulla fascia plantare, ho dovuto allentare tutte le lacciature. Per chi ha il piede largo la UK8 è l'unica opzione.", profile: "foot largo 25.5cm, UK7", verdict: "runs-small", rating: 2 },
      { id: "r7", text: "Punta un po' stretta i primi giorni, dopo un paio di uscite si è moldata al piede. Tieni la tua taglia.", profile: "155cm 50kg, UK5", verdict: "true-to-size", rating: 4 },
      { id: "r8", text: "English: half size up is safer for wide feet. I wear UK 8 and the length is fine but the sides press on the little toe.", profile: "wide feet, UK8", verdict: "runs-small", rating: 3 },
      { id: "r9", text: "Dopo il lavaggio della tomaia a mano è sembrata più ampia, ora devo stringere di più le lacciature per stare fissa.", profile: "165cm 58kg, UK6", verdict: "runs-large", rating: 4 },
      { id: "r10", text: "Tallone ben tenuto, zero bolle. Lunghezza corretta: 25.1cm di piede con la UK7, come da tabella cm.", profile: "foot length 25.1 cm", verdict: "true-to-size", rating: 5 },
      { id: "r11", text: "Il collo del piede alto ci sta a stento dentro il foro, devo spingere il tallone. La mezza taglia in su risolve.", profile: "163cm 57kg, caviglia alta, UK6", verdict: "runs-small", rating: 3 },
      { id: "r12", text: "Le ho prese per camminare, larghe e comode dalla prima giornata: se hai il piede sottile scendi mezza taglia.", profile: "158cm 52kg, UK5.5", verdict: "runs-large", rating: 4 }
    ]
  },
  {
    id: "allen-solly-shirt-women",
    name: "Women Formal Solid Shirt",
    brand: "Allen Solly",
    gender: "women",
    category: "Women · Formal Shirt",
    price: 1079,
    mrp: 2399,
    palette: ["#2F5D50", "#FFFFFF"],
    sizeChart: "S   bust 84-88,  shoulder 36,   sleeve 58, length 62 (cm)\nM   bust 88-92,  shoulder 37,   sleeve 59, length 63 (cm)\nL   bust 92-96,  shoulder 38.5, sleeve 60, length 64 (cm)\nXL  bust 96-101, shoulder 40,   sleeve 61, length 65 (cm)",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: false,
    materialNote: "poliestere robusto non stretch, non si restringe ma stira dopo il lavaggio in caldo",
    reviews: [
      { id: "r1", text: "Le spalle della M erano strette sul mio tessuto largo, il polso tirava. La L ha le spalle giuste senza sembrare un sacco.", profile: "168cm 62kg, spalle 42cm", verdict: "runs-small", rating: 2 },
      { id: "r2", text: "English: after hot wash the fabric relaxed and the shirt got roomier in the body. Cold wash next time, or size down.", profile: "170cm 65kg, UK12", verdict: "runs-large", rating: 4 },
      { id: "r3", text: "Vestibilità fedele: la S combacia con la mia S di Zara, busto e lunghezza a fila. Ideale per l'ufficio.", profile: "164cm 55kg, S formale", verdict: "true-to-size", rating: 5 },
      { id: "r4", text: "Busto generoso ma vita stretta nella L: sulla mia corporatura a volta e camicia entra, sui fianchi tira. La XL appesantisce però.", profile: "173cm 71kg, forma a mela", verdict: "runs-small", rating: 3 },
      { id: "r5", text: "Maniche un po' corte sulla M per le mie braccia lunghe, ma spalle e petto sono corretti. Prendi la tua taglia.", profile: "175cm 60kg, braccia lunghe", verdict: "true-to-size", rating: 4 },
      { id: "r6", text: "Dopo tre lavaggi a 40 gradi il tessuto si è ammorbidito ed è sceso più largo: ora la M ciondola sul busto. Meglio la S.", profile: "161cm 53kg, M provata", verdict: "runs-large", rating: 3 },
      { id: "r7", text: "Spalle perfette, collo comodo, non stringe nemmeno chiuso al primo bottone. Finalmente una camicia che non pizzica al collo.", profile: "166cm 59kg, collo 36", verdict: "true-to-size", rating: 5 },
      { id: "r8", text: "Sul petto pieno la L ha tirato tra i bottoni. L'ho cambiata in XL e sto bene: per chi è generoso al busto, taglia su.", profile: "171cm 74kg, busto 96cm", verdict: "runs-small", rating: 2 },
      { id: "r9", text: "English: true to size, shoulders and sleeve length match the chart (60cm). Looks tailored without pulling at the back.", profile: "169cm 63kg UK12", verdict: "true-to-size", rating: 5 },
      { id: "r10", text: "La S è corta sui fianchi, si sforma se la lasci fuori. Per metterla dentro la M è la scelta giusta.", profile: "157cm 51kg, S regolare", verdict: "runs-large", rating: 3 },
      { id: "r11", text: "All'inizio le spalle sembravano strette, dopo un giorno di indosso il tessuto si è aperto. Non cambiare taglia alla prima prova.", profile: "165cm 60kg, M appena giusta", verdict: "runs-small", rating: 4 },
      { id: "r12", text: "Più larga del previsto sotto le ascelle, la L sembra un overshirt. Se vuoi fit su misura scendi di una taglia.", profile: "177cm 66kg, L usata", verdict: "runs-large", rating: 3 }
    ]
  },
  {
    id: "manyavar-sherwani-cream",
    name: "Cream Textured Sherwani with Churidar",
    brand: "Manyavar",
    gender: "men",
    category: "Men · Ethnic Wear",
    price: 5999,
    mrp: 12999,
    palette: ["#EFE4CE", "#8B6B3E"],
    sizeChart: "38  chest 96,  tummy 94,  shoulder 42,   sleeve 60, length 104 (cm)\n40  chest 101, tummy 99,  shoulder 43.5, sleeve 61, length 105 (cm)\n42  chest 106, tummy 104, shoulder 45,   sleeve 62, length 106 (cm)\n44  chest 111, tummy 109, shoulder 46.5, sleeve 63, length 107 (cm)",
    sizeChartSource: "Brand size guide — consultata nov 2026",
    runsSmall: false,
    materialNote: "tessuto ricamato rigido, non stretch, nessun restringimento ma va a secco",
    reviews: [
      { id: "r1", text: "Spalle strette nella 40: non riuscivo a sollevare le braccia per i ricami. La 42 ha le spalle e il petto giusti.", profile: "179cm 76kg, spalle 45cm", verdict: "runs-small", rating: 2 },
      { id: "r2", text: "L'ho fatto pulire in lavaggio umido: dopo è sembrato più largo in vita, ora la 40 ciondola con la cintura. Prima era perfetta.", profile: "172cm 70kg, 40 solito", verdict: "runs-large", rating: 4 },
      { id: "r3", text: "Fedele alla tabella Manyavar: 42 come la mia solita 42, lunghezza fino al ginocchio, manica al polso.", profile: "176cm 74kg, 42 standard", verdict: "true-to-size", rating: 5 },
      { id: "r4", text: "English: true to size, chest is exactly 106cm on the 42 and sits close without pulling. Churidar fits too.", profile: "181cm 79kg, UK42", verdict: "true-to-size", rating: 5 },
      { id: "r5", text: "Addome marcato: la 44 entra sul petto ma il tummy della 46 avrebbe respirato di più. Scegli sulla circonferenza pancia, non sull'altezza.", profile: "174cm 84kg, pancia 105cm", verdict: "runs-small", rating: 3 },
      { id: "r6", text: "Dopo la cerimonia l'ho lavato contro indicazioni: il ricamo si è rattrappito 1cm e le maniche sono diventate corte.", profile: "170cm 68kg, 40", verdict: "runs-small", rating: 2 },
      { id: "r7", text: "La 38 era attillata sul collo e tirava quando guidavo. Consiglio di prendere la taglia della circonferenza torace reale.", profile: "168cm 65kg, torace 97cm", verdict: "runs-small", rating: 3 },
      { id: "r8", text: "Ottimo fit sulle spalle e largo sui fianchi: se sei magro la 40 risulta ampia in vita ma non sembra sformato.", profile: "184cm 72kg, fisico longilineo", verdict: "runs-large", rating: 4 },
      { id: "r9", text: "Il churidar nella 42 era corto sulle caviglie, il sherwani invece calza bene. Compra per la taglia del copricorpo.", profile: "177cm 75kg, UK42", verdict: "true-to-size", rating: 4 },
      { id: "r10", text: "Spazio buono al petto, collo comodo anche con il bottoncino chiuso. Il consiglio è di non scendire di taglia per un fit slim.", profile: "183cm 82kg, 44 preso", verdict: "runs-large", rating: 5 },
      { id: "r11", text: "Stretto tra le scapole quando mi piegavo in avanti, la stoffa rigida non dà. La 44 ha risolto ma la manica va rifatta.", profile: "180cm 78kg, scapole larghe", verdict: "runs-small", rating: 3 },
      { id: "r12", text: "English: fits true to size after steaming, shoulders were tight for the first hour then the lining gave in. Chart is right.", profile: "175cm 73kg, size 40", verdict: "true-to-size", rating: 4 }
    ]
  }
];

/*
---

*This document was developed with the assistance of generative AI tools for research, structuring, and content generation. Final content has been reviewed and validated by the author. Full compliance with: Reg. (EU) 2024/1689 (AI Act) Art. 50 · Italian Law 132/2025 Art. 13 · EU Code of Practice on AI Transparency (2026) · U.S. AI Labeling Act (S. 4915) · U.S. H.R.8479 · U.S. Executive Order on AI (Dec 2025) · California TFAIA & AB 2013 (eff. Jan 2026).*
*/
