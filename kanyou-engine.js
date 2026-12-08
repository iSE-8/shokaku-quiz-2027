/* Independent idiom quiz generator; original meanings and usage examples. */
(function(){
 'use strict';
 const data=window.KANYOU;
 if(!Array.isArray(data)||data.length<30)throw new Error('慣用句のデータが不足しています。');
 const types=['漢字 → 読み方','読み方 → 漢字','意味 → 慣用句','慣用句 → 意味','語句の穴埋め','文章・使用例'];
 const quotas=[0,0,8,8,7,7];
 const shuffle=xs=>{const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 const pick=xs=>xs[Math.floor(Math.random()*xs.length)];
 const norm=s=>s.normalize('NFKC').replace(/\s/g,'');
 const clusters=[['妨害','悪化','抑制','介入'],['親密','人脈','遠慮'],['感動','感心','尊敬','共感','実感'],['困難','切迫','疲労','多忙'],['怒り','非難','軽視'],['怠慢','油断','消極','倦怠'],['努力','忍耐','学習','熟達','育成'],['能力','自信','自慢','達成'],['不安','悩み','恐怖','疑問','驚き'],['協力','一致','援助','擁護'],['監視','注意','配慮','傾聴'],['失敗','裏切り','欺瞞'],['秘密','情報'],['離脱','終了'],['時機','開始','進展'],['思考','理解','解決'],['安堵','回復','休息','余裕']];
 const first=s=>(s.match(/^[一-龯々]+/)||[])[0]||'';
 const related=(a,b)=>a.group===b.group||clusters.some(g=>g.includes(a.group)&&g.includes(b.group))||(first(a.word)&&first(a.word)===first(b.word));
 function likeness(a,b){let score=0;for(let i=0;i<Math.min(a.length,b.length);i++)if(a[i]===b[i])score+=2;for(const c of new Set(a))if(b.includes(c))score++;return score-Math.abs(a.length-b.length)*1.5;}
 const noteQuestion=r=>['敷居が高い','檄を飛ばす','流れに棹さす','役不足'].includes(r.word)?'本来の意味':r.word==='目がない'?'好みを表す意味':'意味';
 function build(row,t,count,prev,next,prevChoiceTopics=[]){
  const other=data.filter(r=>r!==row&&r!==prev&&r!==next&&!prevChoiceTopics.includes(r.word));
  const semantic=other.filter(r=>!related(row,r));
  const explanation=`${row.word}（${row.reading}）\n意味：${row.meaning}\n使用例：${row.example.replace('□',row.word)}${row.note?'\n補足：'+row.note:''}`;
  let question,answer,wrong,choiceRows=[];
  const choose=(pool,field,similar=false)=>{
   let items=shuffle(pool).filter(r=>norm(r[field])!==norm(row[field]));
   if(similar)items=items.map(r=>({r,s:likeness(row[field],r[field])+Math.random()*3})).sort((a,b)=>b.s-a.s).map(x=>x.r);
   const seen=new Set([norm(row[field])]);choiceRows=[];
   for(const r of items){if(seen.has(norm(r[field])))continue;seen.add(norm(r[field]));choiceRows.push(r);if(choiceRows.length===count-1)break;}
   return choiceRows.map(r=>r[field]);
  };
  const sense=noteQuestion(row);
  switch(t){
   case 0:question=pick([`「${row.word}」の読み方はどれですか？`,`次の表現を正しく読むと？\n\n${row.word}`]);answer=row.reading;wrong=choose(other,'reading',true);break;
   case 1:question=pick([`「${row.reading}」の正しい漢字表記はどれですか？`,`次の読み方に当てはまる慣用表現を選んでください。\n\n${row.reading}`]);answer=row.word;wrong=choose(other,'word',true);break;
   case 2:question=pick([`次の意味に当てはまる慣用表現を選んでください。\n\n${row.meaning}`,`${row.meaning}\n\nこの意味を表す慣用表現はどれですか？`]);answer=row.word;wrong=choose(semantic,'word');break;
   case 3:question=pick([`「${row.word}」の${sense}はどれですか？`,`次の表現が持つ${sense}を選んでください。\n\n${row.word}`]);answer=row.meaning;wrong=choose(semantic,'meaning');break;
   case 4:{if(!row.hole)return null;const [part,alternatives]=row.hole;question=`次の慣用表現の□に入る語句はどれですか？\n\n${row.word.replace(part,'□')}\n\n意味：${row.meaning}`;answer=part;wrong=shuffle(alternatives).slice(0,count-1);break;}
   case 5:{question=pick([`次の文で「${row.meaning.replace(/。$/,'')}」という意味を表す慣用表現を選んでください。\n\n${row.example}`,`次の文の□に入る慣用表現はどれですか？\n\n${row.example}\n\n意味：${row.meaning}`]);answer=row.word;
    // Match the grammatical form where possible; the stated meaning disambiguates the example.
    const noun=r=>/(だ|にある|だった)$/.test(r.example.split('□')[1].replace(/。$/,''));
    const matched=semantic.filter(r=>noun(r)===noun(row));wrong=choose(matched.length>=count-1?matched:semantic,'word');break;}
   default:return null;
  }
  if(wrong.length!==count-1||new Set([answer,...wrong].map(norm)).size!==count)return null;
  if([0,1,2,3,5].includes(t)&&norm(question).includes(norm(answer)))return null;
  if([prev,next].filter(Boolean).some(r=>[r.word,r.reading,r.meaning].some(v=>question.includes(v)||wrong.some(w=>w.includes(v)))))return null;
  return {category:'kanyou',topic:row.word,type:types[t],question,answer,wrong,options:shuffle([answer,...wrong]),explanation,choiceTopics:choiceRows.map(r=>r.word)};
 }
 function generate(count){
  if(![3,4,5].includes(count))throw new Error('選択肢数が不正です。');
  for(let attempt=0;attempt<100;attempt++){
   const plan=[],remaining=quotas.slice(),used=new Set();
   for(let i=0;i<30;i++){
    const prev=plan[i-1];
    const ts=shuffle(types.map((_,j)=>j).filter(t=>remaining[t]>0&&t!==prev?.t)).sort((a,b)=>remaining[b]-remaining[a]);
    let chosen;
    for(const t of ts){const r=shuffle(data.filter(r=>!used.has(r.word)&&(!prev||!related(prev.row,r))&&(t!==4||r.hole))).find(r=>!prev||!r.word.includes(prev.row.word)&&!prev.row.word.includes(r.word));if(r){chosen={row:r,t};break;}}
    if(!chosen)break;plan.push(chosen);remaining[chosen.t]--;used.add(chosen.row.word);
   }
   if(plan.length!==30)continue;
   const result=[];
   for(let i=0;i<plan.length;i++){const p=plan[i];const q=build(p.row,p.t,count,plan[i-1]?.row,plan[i+1]?.row,result[i-1]?.choiceTopics);if(!q)break;result.push(q);}
   if(result.length===30)return result;
  }
  return null;
 }
 window.KanyouQuiz={generate,types,quotas,related};
})();
