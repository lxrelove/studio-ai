type Card={front:string;back:string};
function sentences(t:string):string[]{return t.split(/[.!?]\s+/).map(s=>s.trim()).filter(s=>s.length>25)}
function keywords(t:string,n=8):string[]{const stop=new Set("the a an and or of to in is are il lo la le gli di a da in con su per tra fra che e non si più anche come".split(" "));const c=new Map<string,number>();for(const w of t.toLowerCase().match(/[\p{L}]{4,}/gu)||[])if(!stop.has(w))c.set(w,(c.get(w)||0)+1);return [...c.entries()].sort((a,b)=>b[1]-a[1]).slice(0,n).map(e=>e[0])}
function flashcards(t:string):Card[]{return sentences(t).slice(0,10).map(s=>{const k=keywords(s,1)[0]||"concetto";return{front:`Che cosa dice il testo su ${k}?`,back:s}})}
function quiz(t:string){return keywords(t,5).map(k=>({question:`Quale parola chiave compare nel testo?`,answer:k,options:[k,"fotografia","cucina","sport"].sort()}))}
const demo="La fotosintesi è il processo con cui le piante trasformano luce acqua e anidride carbonica in zuccheri e ossigeno. La clorofilla assorbe soprattutto luce blu e rossa. Questo processo sostiene quasi tutta la vita sulla Terra perché produce ossigeno e cibo.";
console.log("Parole chiave:",keywords(demo).join(", "));
console.log("\nFlashcard:");flashcards(demo).forEach((c,i)=>console.log(`${i+1}. ${c.front}\n   ${c.back}`));
console.log("\nQuiz:");quiz(demo).forEach((q,i)=>console.log(`${i+1}. ${q.question} ${q.options.join(" / ")} -> ${q.answer}`));
