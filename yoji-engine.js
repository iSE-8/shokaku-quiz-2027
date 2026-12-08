/* Independent four-character idiom question generator. */
(function(){
 'use strict';
 const data=window.YOJI;
 if(!Array.isArray(data)||data.length<30)throw new Error('四字熟語のデータが不足しています。');
 const types=['漢字 → 読み方','読み方 → 漢字','意味 → 四字熟語','四字熟語 → 意味','漢字の穴埋め','文章・使用例'];
 const quotas=[4,4,6,6,5,5];
 const shuffled=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const pick=xs=>xs[Math.floor(Math.random()*xs.length)];
 const norm=s=>s.normalize('NFKC');
 const related=(a,b)=>a.group===b.group || [['努力','集中','学習'],['迷い','混乱'],['危機','困難','苦痛'],['態度','誠実'],['比較','関係'],['変化','時間','成長'],['発想','対応']].some(g=>g.includes(a.group)&&g.includes(b.group));
 // Similar written/phonetic alternatives, always existing idioms rather than invented readings.
 function likeness(a,b){let score=0;for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]===b[i])score+=2;for(const c of new Set(a))if(b.includes(c))score++;return score-Math.abs(a.length-b.length)*1.5;}
 function build(row,t,count,previous,next){
  const others=data.filter(r=>r!==row&&r!==previous&&r!==next);
  const e=`${row.word}（${row.reading}）\n意味：${row.meaning}\n使用例：${row.example.replace('□',row.word)}${row.note?'\n補足：'+row.note:''}`;
  let question,answer,wrong,choiceRows=[];
  const choose=(pool,field,similar=false)=>{
   let items=shuffled(pool).filter(r=>r[field]!==row[field]);
   if(similar)items=items.map(r=>({r,s:likeness(row[field],r[field])+Math.random()*2})).sort((a,b)=>b.s-a.s).map(x=>x.r);
   const seen=new Set([norm(row[field])]);
   choiceRows=[];for(const r of items){if(seen.has(norm(r[field])))continue;seen.add(norm(r[field]));choiceRows.push(r);if(choiceRows.length===count-1)break;}
   return choiceRows.map(r=>r[field]);
  };
  const semantic=others.filter(r=>!related(row,r));
  switch(t){
   case 0:question=pick([`「${row.word}」の一般的な読み方はどれですか？`,`次の四字熟語を正しく読むと？\n\n${row.word}`]);answer=row.reading;wrong=choose(others,'reading',true);break;
   case 1:question=pick([`「${row.reading}」の正しい漢字表記はどれですか？`,`次の読み方に当てはまる四字熟語は？\n\n${row.reading}`]);answer=row.word;wrong=choose(others,'word',true);break;
   case 2:question=pick([`次の意味に当てはまる四字熟語を選んでください。\n\n${row.meaning}`,`${row.meaning}\n\nこの意味を持つ四字熟語はどれですか？`]);answer=row.word;wrong=choose(semantic,'word');break;
   case 3:question=pick([`「${row.word}」の意味はどれですか？`,`次の四字熟語が表す内容を選んでください。\n\n${row.word}`]);answer=row.meaning;wrong=choose(semantic,'meaning');break;
   case 4:{if(!row.hole)return null;const [i,alternatives]=row.hole;question=`次の四字熟語の□に入る漢字はどれですか？\n\n${row.word.slice(0,i)}□${row.word.slice(i+1)}\n\n意味：${row.meaning}`;answer=row.word[i];wrong=shuffled(alternatives).slice(0,count-1);break;}
   case 5:{question=`次の文で「${row.meaning.replace(/。$/,'')}」という意味を表す四字熟語を選んでください。\n\n${row.example}`;answer=row.word;
    const suffix=row.example.split('□')[1];const marker=(suffix.match(/^(?:に|な|の|と|で|を|し|だ|が|も)/)||[])[0];
    const matched=semantic.filter(r=>marker&&r.example.split('□')[1].startsWith(marker));
    wrong=choose(matched.length>=count-1?matched:semantic,'word');break;}
   default:return null;
  }
  if(wrong.length!==count-1||new Set([answer,...wrong].map(norm)).size!==count)return null;
  return {category:'yoji',topic:row.word,type:types[t],question,answer,wrong,options:shuffled([answer,...wrong]),explanation:e,choiceTopics:choiceRows.map(r=>r.word)};
 }
 function generate(count){
  if(![3,4,5].includes(count))throw new Error('選択肢数が不正です。');
  for(let attempt=0;attempt<100;attempt++){
   const plan=[],remaining=quotas.slice(),used=new Set();
   for(let i=0;i<30;i++){
    const prev=plan[i-1];
    const ts=shuffled(types.map((_,i)=>i).filter(t=>remaining[t]>0&&t!==prev?.t)).sort((a,b)=>remaining[b]-remaining[a]);
    let chosen;
    for(const t of ts){const r=shuffled(data.filter(r=>!used.has(r.word)&&(!prev||!related(prev.row,r))&&(t!==4||r.hole))).find(r=>!prev||!r.word.includes(prev.row.word));if(r){chosen={row:r,t};break;}}
    if(!chosen)break;
    plan.push(chosen);remaining[chosen.t]--;used.add(chosen.row.word);
   }
   if(plan.length!==30)continue;
   const result=plan.map((p,i)=>build(p.row,p.t,count,plan[i-1]?.row,plan[i+1]?.row));
   if(result.every(Boolean))return result;
  }
  return null;
 }
 window.YojiQuiz={generate,types,quotas,related};
})();
