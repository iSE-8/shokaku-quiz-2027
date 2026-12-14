'use strict';
const $=id=>document.getElementById(id);
const TOTAL=30;
const festivals=window.MATSURI;
if(!Array.isArray(festivals)||!Array.isArray(window.SUPPLEMENT)||!Array.isArray(window.NEWS)||!Array.isArray(window.SHOKUKAI))throw new Error("問題データが不足しています。");
const news=window.NEWS;
const name=f=>`${f.name}（${f.reading}）`;
// A single, name-free description per festival for this round. The original
// explanation remains available after the learner has answered correctly.
let quizPurposes=new Map();
const full=f=>`${f.date}\n${quizPurposes.get(f.name)}`;
// Display-only readings: keep question/answer data and scoring unchanged.
const readingTerms = {
 '職階':'しょっかい','祭主':'さいしゅ','少宮司':'しょうぐうじ','禰宜':'ねぎ','権禰宜':'ごんねぎ','宮掌':'ぐじょう／くじょう',
 '黒田清子':'くろだ さやこ','池田厚子':'いけだ あつこ',
 '黒田静子':'くろだ しずこ','黒田晴子':'くろだ はるこ','池田敦子':'いけだ あつこ','池田篤子':'いけだ あつこ',
 '神饌':'しんせん','奉幣':'ほうへい','勅使':'ちょくし','幣帛':'へいはく',
 '天照大御神':'あまてらすおおみかみ','皇大神宮':'こうたいじんぐう','豊受大神宮':'とようけだいじんぐう',
 '荒祭宮':'あらまつりのみや','内宮':'ないくう','外宮':'げくう',
 '神御衣':'かんみそ','和妙':'にぎたえ','荒妙':'あらたえ','絹布':'けんぷ','麻布':'あさぬの／まふ',
 '神田':'しんでん','御料米':'ごりょうまい','御料':'ごりょう','初穂':'はつほ','新穀':'しんこく',
 '堅塩':'かたしお','御饌殿':'みけでん','御饌':'みけ','神酒':'みき／しんしゅ','御神酒':'おみき',
 '三節祭':'さんせつさい','五穀豊穣':'ごこくほうじょう',
 '神宮大麻':'じんぐうたいま','神宮暦':'じんぐうれき','お神札':'おふだ','御神札':'おふだ','神札':'ふだ／しんさつ','大麻':'おおぬさ／たいま','奉製':'ほうせい',
 '頒布':'はんぷ','奉告':'ほうこく','奉織':'ほうしょく','修祓':'しゅばつ','祓い清める':'はらいきよめる',
 
 '祝詞':'のりと','由貴大御饌':'ゆきのおおみけ','由貴夕大御饌':'ゆきのゆうべのおおみけ','由貴朝大御饌':'ゆきのあしたのおおみけ','大御饌':'おおみけ','御木曳':'おきひき','御樋代木':'みひしろぎ','神楽殿':'かぐらでん','御神体':'ごしんたい','御祭神':'ごさいじん','氏神':'うじがみ','大宮司':'だいぐうじ','神職':'しんしょく','楽師':'がくし',
 '遙拝':'ようはい','皇霊殿':'こうれいでん','四丈殿':'よじょうでん','五丈殿':'ごじょうでん','東遊':'あずまあそび','若水':'わかみず','御垣内':'みかきうち','地主神':'じぬしのかみ','御霊':'みたま',
 ...{"山口祭": "やまぐちさい", "木本祭": "このもとさい", "御杣始祭": "みそまはじめさい", "御樋代木奉曳式": "みひしろぎほうえいしき", "御船代祭": "みふなしろさい", "御木曳初式": "おきひきぞめしき", "木造始祭": "こづくりはじめさい", "仮御樋代木伐採式": "かりみひしろぎばっさいしき", "式年遷宮": "しきねんせんぐう", "心御柱": "しんのみはしら", "御杣山": "みそまやま", "御樋代": "みひしろ", "御装束": "おんしょうぞく", "神宝": "しんぽう", "役木": "やくぎ", "旧神領民": "きゅうしんりょうみん", "小工": "こだくみ", "忌斧": "いみおの", "御饌都神": "みけつかみ", "豊受大御神": "とようけのおおみかみ", "神明造": "しんめいづくり", "大社造": "たいしゃづくり", "流造": "ながれづくり", "春日造": "かすがづくり", "住吉造": "すみよしづくり", "常若": "とこわか", "遷御": "せんぎょ", "別宮": "べつぐう", "摂社": "せっしゃ", "末社": "まっしゃ", "所管社": "しょかんしゃ", "正宮": "しょうぐう", "川曳": "かわびき", "陸曳": "おかびき", "月読尊": "つきよみのみこと", "伊弉諾尊": "いざなぎのみこと", "大山祇神": "おおやまつみのかみ"},
 ...Object.fromEntries(festivals.map(f=>[f.name,f.reading]))
};
const readingPattern=new RegExp(Object.keys(readingTerms).sort((a,b)=>b.length-a.length).join('|'),'g');
function withReadings(value){return value.replace(readingPattern,(word,index,original)=>{
 // Existing festival-name readings must not be duplicated.
 if (/^[（(][ぁ-ゖー・／\s]+[）)]/.test(original.slice(index+word.length)))return word;
 return `${word}（${readingTerms[word]}）`;
});}

// News-only display readings. Raw question data and answer matching remain unchanged.
const newsReadingTerms={...readingTerms,...{
 "Anthropic": "アンソロピック",
 "Claude": "クロード",
 "OpenAI": "オープンエーアイ",
 "ChatGPT": "チャットジーピーティー",
 "Gemini": "ジェミニ",
 "Grok": "グロック",
 "xAI": "エックスエーアイ",
 "SpaceX": "スペースエックス",
 "Starlink": "スターリンク",
 "Twitter": "ツイッター",
 "X": "エックス",
 "Threads": "スレッズ",
 "Instagram": "インスタグラム",
 "TikTok": "ティックトック",
 "Discord": "ディスコード",
 "iCloud": "アイクラウド",
 "Google Drive": "グーグルドライブ",
 "OneDrive": "ワンドライブ",
 "Bluetooth": "ブルートゥース",
 "Google": "グーグル",
 "Meta": "メタ",
 "Apple": "アップル",
 "Microsoft": "マイクロソフト",
 "Amazon": "アマゾン",
 "Facebook": "フェイスブック",
 "NVIDIA": "エヌビディア",
 "TSMC": "ティーエスエムシー",
 "Tesla": "テスラ",
 "Intel": "インテル",
 "AMD": "エーエムディー",
 "Qualcomm": "クアルコム",
 "Broadcom": "ブロードコム",
 "Oracle": "オラクル",
 "Netflix": "ネットフリックス",
 "Adobe": "アドビ",
 "Motorola": "モトローラ",
 "Mozilla": "モジラ",
 "Mastercard": "マスターカード",
 "McDonald’s": "マクドナルド",
 "Midjourney": "ミッドジャーニー",
 "Siri": "シリ",
 "Copilot": "コパイロット",
 "GeForce": "ジーフォース",
 "GMO": "ジーエムオー",
 "Y!mobile": "ワイモバイル",
 "UQ mobile": "ユーキューモバイル",
 "ahamo": "アハモ",
 "GAFAM": "ガーファム",
 "GPU": "ジーピーユー",
 "CPU": "シーピーユー",
 "AI": "エーアイ",
 "IT": "アイティー",
 "DX": "ディーエックス",
 "VR": "ブイアール",
 "GPS": "ジーピーエス",
 "USB": "ユーエスビー",
 "Web": "ウェブ",
 "SNS": "エスエヌエス",
 "QR": "キューアール",
 "G7": "ジーセブン",
 "G20": "ジートゥエンティ",
 "COP31": "コップ31",
 "COP30": "コップ30",
 "COP": "コップ",
 "NATO": "ナトー",
 "EU": "イーユー",
 "UNHCR": "ユーエヌエイチシーアール",
 "WHO": "ダブリューエイチオー",
 "UNESCO": "ユネスコ",
 "IMF": "アイエムエフ",
 "WTO": "ダブリューティーオー",
 "UNICEF": "ユニセフ",
 "IAEA": "アイエーイーエー",
 "BRICS": "ブリックス",
 "ASEAN": "アセアン",
 "GDP": "ジーディーピー",
 "CPI": "シーピーアイ",
 "NISA": "ニーサ",
 "GNI": "ジーエヌアイ",
 "PMI": "ピーエムアイ",
 "iDeCo": "イデコ",
 "ESG": "イーエスジー",
 "OPEC": "オペック",
 "OECD": "オーイーシーディー",
 "APEC": "エイペック",
 "ILO": "アイエルオー",
 "SDGs": "エスディージーズ",
 "WBC": "ダブリュービーシー",
 "F1": "エフワン",
 "JAXA": "ジャクサ",
 "NASA": "ナサ",
 "ESA": "イーエスエー",
 "JICA": "ジャイカ",
 "SLIM": "スリム",
 "H3ロケット": "エイチスリーロケット",
 "H-IIAロケット": "エイチツーエーロケット",
 "SAKE": "サケ",
 "北海道胆振東部地震": "ほっかいどういぶりとうぶじしん",
 "輪島市": "わじまし",
 "輪島塗": "わじまぬり",
 "自然の叡智": "しぜんのえいち",
 "電子処方箋": "でんししょほうせん",
 "備蓄米": "びちくまい",
 "線状降水帯": "せんじょうこうすいたい",
 "酒造好適米": "しゅぞうこうてきまい",
 "合計特殊出生率": "ごうけいとくしゅしゅっしょうりつ",
 "国勢調査": "こくせいちょうさ",
 "有田焼": "ありたやき",
 "南部鉄器": "なんぶてっき",
 "西陣織": "にしじんおり",
 "備前焼": "びぜんやき",
 "胡錦濤": "こ きんとう",
 "江沢民": "こう たくみん",
 "李克強": "り こくきょう",
 "温家宝": "おん かほう",
 "蓮舫": "れんほう",
 "黒田東彦": "くろだ はるひこ",
 "白川方明": "しらかわ まさあき",
 "福井俊彦": "ふくい としひこ",
 "速水優": "はやみ まさる",
 "高市早苗": "たかいち さなえ",
 "石破茂": "いしば しげる",
 "春闘": "しゅんとう",
 "御木曳行事": "おきひきぎょうじ",
 "御白石持行事": "おしらいしもちぎょうじ",
 "御聴許": "ごちょうきょ",
 "御用材": "ごようざい",
 "御料材": "ごりょうざい",
 "鎮地祭": "ちんちさい",
 "上棟祭": "じょうとうさい",
 "木曽谷": "きそだに",
 "裏木曽": "うらきそ",
 "上松町": "あげまつまち",
 "御正宮": "ごしょうぐう",
 "大御神": "おおみかみ",
 "新宮": "にいみや",
 "御敷地": "みしきち",
 "御造営": "ごぞうえい",
 "五十鈴川": "いすずがわ",
 "崇敬者": "すうけいしゃ",
 "特別神領民": "とくべつしんりょうみん",
 "氏子総代": "うじこそうだい",
 "宮司": "ぐうじ",
 "愛子内親王": "あいこないしんのう",
 "佳子内親王": "かこないしんのう",
 "悠仁親王": "ひさひとしんのう",
 "秋篠宮皇嗣": "あきしののみやこうし",
 "同妃両殿下": "どうひりょうでんか",
 "加冠の儀": "かかんのぎ",
 "即位礼正殿の儀": "そくいれいせいでんのぎ",
 "大嘗祭": "だいじょうさい",
 "朝賀の儀": "ちょうがのぎ",
 "立太子の礼": "りったいしのれい",
 "徳仁": "なるひと",
 "明仁": "あきひと",
 "文仁": "ふみひと",
 "裕仁": "ひろひと",
 "嘉仁": "よしひと",
 "彬子女王": "あきこじょおう",
 "瑶子女王": "ようこじょおう",
 "承子女王": "つぐこじょおう",
 "敬宮": "としのみや",
 "賢島": "かしこじま",
 "答志島": "とうしじま",
 "神島": "かみしま",
 "菅島": "すがしま",
 "坂手島": "さかてじま",
 "英虞湾": "あごわん",
 "萬古焼": "ばんこやき",
 "紀伊山地": "きいさんち",
 "熊野古道": "くまのこどう",
 "洞爺湖": "とうやこ",
 "瀬田の唐橋": "せたのからはし",
 "錦帯橋": "きんたいきょう",
 "渡月橋": "とげつきょう",
 "尾鷲市": "おわせし",
 "三浦璃来": "みうら りく",
 "木原龍一": "きはら りゅういち",
 "髙木美帆": "たかぎ みほ",
 "小平奈緒": "こだいら なお",
 "髙木菜那": "たかぎ なな",
 "坂本花織": "さかもと かおり",
 "荒川静香": "あらかわ しずか",
 "大谷翔平": "おおたに しょうへい",
 "田中希実": "たなか のぞみ",
 "福部真子": "ふくべ まこ",
 "寺田明日香": "てらだ あすか",
 "山本有真": "やまもと ゆま",
 "長嶋茂雄": "ながしま しげお",
 "飛鳥・藤原の宮都": "あすか・ふじわらのきゅうと",
 "日本被団協": "にほんひだんきょう",
 "制御性T細胞": "せいぎょせいティーさいぼう",
 "不斉自己触媒作用": "ふせいじこしょくばいさよう",
 "麹菌": "こうじきん",
 "末梢性免疫寛容": "まっしょうせいめんえきかんよう",
 "金属有機構造体": "きんぞくゆうきこうぞうたい",
 "自己触媒作用": "じこしょくばいさよう",
 "不斉": "ふせい",
 "御装束神宝": "おんしょうぞくしんぽう",
 "povo": "ポヴォ"
}};
const newsReadingPattern=new RegExp(Object.keys(newsReadingTerms).sort((a,b)=>b.length-a.length).map(term=>{
 const escaped=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return (/^[A-Za-z0-9]/.test(term)?'(?<![A-Za-z0-9])':'')+escaped+(/[A-Za-z0-9]$/.test(term)?'(?![A-Za-z0-9])':'');
}).join('|'),'g');
function withNewsReadings(value){
 return value.replace(newsReadingPattern,(word,index,original)=>{
  const after=original.slice(index+word.length);
  if (/^[（(][ぁ-ゖァ-ヺー・／0-9\s]+[）)]/.test(after)||after.startsWith('：'+newsReadingTerms[word]+'）'))return word;
  // Avoid a nested or redundant annotation for an abbreviation already in parentheses.
  if (/[（(]$/.test(original.slice(0,index))&&/^[）)]/.test(after)){
   if(word==='UNESCO'&&original.slice(0,index).endsWith('ユネスコ（'))return word;
   return `${word}：${newsReadingTerms[word]}`;
  }
  // Already followed by an expansion; retain it and put the reading before it.
  return `${word}（${newsReadingTerms[word]}）`;
 });
}
// Abbreviation notes are intentionally hidden until the correct answer is selected.
const newsAbbreviationTerms = {
 "WHO": "World Health Organization（世界保健機関）",
 "WTO": "World Trade Organization（世界貿易機関）",
 "UNHCR": "United Nations High Commissioner for Refugees（国連難民高等弁務官）。事務所の正式英語名は Office of the United Nations High Commissioner for Refugees。",
 "UNESCO": "United Nations Educational, Scientific and Cultural Organization（国連教育科学文化機関）",
 "UNICEF": "United Nations International Children's Emergency Fund（旧称：国連国際児童緊急基金）。現在は United Nations Children's Fund（国連児童基金）だが、旧称の略称を継承。",
 "IAEA": "International Atomic Energy Agency（国際原子力機関）",
 "ILO": "International Labour Organization（国際労働機関）",
 "IMF": "International Monetary Fund（国際通貨基金）",
 "NATO": "North Atlantic Treaty Organization（北大西洋条約機構）",
 "EU": "European Union（欧州連合）",
 "ASEAN": "Association of Southeast Asian Nations（東南アジア諸国連合）",
 "BRICS": "Brazil（ブラジル）、Russia（ロシア）、India（インド）、China（中国）、South Africa（南アフリカ）の頭文字。名称の由来であり、現在の全加盟国を示すものではない。",
 "G7": "Group of Seven（主要7か国の枠組み）",
 "G20": "Group of Twenty（主要20か国・地域の枠組みの呼称）",
 "COP": "Conference of the Parties（締約国会議）。気候変動のニュースでは国連気候変動枠組条約の締約国会議を指す。数字は開催回数。",
 "GDP": "Gross Domestic Product（国内総生産）",
 "GNI": "Gross National Income（国民総所得）",
 "CPI": "Consumer Price Index（消費者物価指数）",
 "PMI": "Purchasing Managers’ Index（購買担当者景気指数）",
 "NISA": "Nippon Individual Savings Account（少額投資非課税制度の愛称）",
 "iDeCo": "individual-type Defined Contribution pension plan（個人型確定拠出年金）の一部を取った愛称。",
 "ESG": "Environment（環境）、Social（社会）、Governance（企業統治）",
 "OPEC": "Organization of the Petroleum Exporting Countries（石油輸出国機構）",
 "OECD": "Organisation for Economic Co-operation and Development（経済協力開発機構）",
 "APEC": "Asia-Pacific Economic Cooperation（アジア太平洋経済協力）",
 "SDGs": "Sustainable Development Goals（持続可能な開発目標）",
 "WBC": "World Baseball Classic（ワールド・ベースボール・クラシック）",
 "F1": "Formula One（フォーミュラ1）",
 "W杯": "World Cup（ワールドカップ）。Wは World の頭文字。",
 "GMO": "Global Media Online（グローバルメディアオンライン）という旧社名に由来。",
 "UQ": "Universal Quality（普遍的かつ高品質）に由来するブランド名。",
 "AI": "Artificial Intelligence（人工知能）",
 "IT": "Information Technology（情報技術）",
 "ChatGPT": "Chat（対話）＋ Generative Pre-trained Transformer（生成型事前学習済みトランスフォーマー）。GPTが後半3語の頭文字。",
 "GPU": "Graphics Processing Unit（画像処理装置）",
 "CPU": "Central Processing Unit（中央処理装置）",
 "AMD": "Advanced Micro Devices（アドバンスト・マイクロ・デバイセズ）",
 "TSMC": "Taiwan Semiconductor Manufacturing Company（台湾積体電路製造）",
 "GAFAM": "Google、Apple、Facebook（現Meta）、Amazon、Microsoft の頭文字。",
 "DX": "Digital Transformation（デジタル変革）。Xは英語で trans- を略して表記する慣習に由来。",
 "VR": "Virtual Reality（仮想現実）",
 "GPS": "Global Positioning System（全地球測位システム）",
 "USB": "Universal Serial Bus（ユニバーサル・シリアル・バス）",
 "SNS": "Social Networking Service（ソーシャル・ネットワーキング・サービス）",
 "QR": "Quick Response（素早い応答）。QRコードの名称の由来。",
 "JAXA": "Japan Aerospace Exploration Agency（宇宙航空研究開発機構）",
 "NASA": "National Aeronautics and Space Administration（米国航空宇宙局）",
 "ESA": "European Space Agency（欧州宇宙機関）",
 "JICA": "Japan International Cooperation Agency（国際協力機構）",
 "SLIM": "Smart Lander for Investigating Moon（小型月着陸実証機）"
};
const newsAbbreviationPattern = new RegExp('(?<![A-Za-z0-9])(?:'+Object.keys(newsAbbreviationTerms).filter(k=>k!=='COP').sort((a,b)=>b.length-a.length).join('|')+'|COP(?:[0-9]+)?)(?![A-Za-z0-9])','g');
function newsAbbreviationNotes(q){
 const texts=[q.question,q.answer,q.explanation,...(q.options||[])];
 const found=new Map();
 for(const value of texts){
  for(const match of value.matchAll(newsAbbreviationPattern)){
   const word=match[0],key=/^COP[0-9]*$/.test(word)?'COP':word;
   if(!found.has(key))found.set(key,word);
  }
 }
 const notes=[...found].map(([key,word])=>{
  const label=key==='UQ'?'UQ（ユーキュー）':key==='W杯'?'W杯（ワールドカップ）':withNewsReadings(word);
  return label+'：'+newsAbbreviationTerms[key];
 });
 return notes.length?'\n\n略称・名称の内訳\n'+notes.join('\n\n'):'';
}
function displayQuizText(q,value){return q.category==='news'?withNewsReadings(value):(q.category==='yoji'||q.category==='kanyou')?value:withReadings(value);}

// Editorial categories for selecting plausible distractors (not official classifications).
const relatedGroups=[
 ['歳旦祭','元始祭','建国記念祭','天長祭'],
 ['昭和天皇祭遙拝','神武天皇祭遙拝','春季皇霊祭遙拝','秋季皇霊祭遙拝'],
 ['興玉神祭','御卜','月次祭','神嘗祭','大祓'],
 ['一月十一日御饌','日別朝夕大御饌祭','歳旦祭'],
 ['祈年祭','御園祭','神田下種祭','風日祈祭','抜穂祭','神嘗祭','新嘗祭','月次祭'],
 ['神御衣奉織始祭','神御衣奉織鎮謝祭','神御衣祭'],
 ['御酒殿祭','御塩殿祭','日別朝夕大御饌祭','神嘗祭','月次祭','新嘗祭'],
 ['大麻暦奉製始祭','大麻暦頒布終了祭','大麻用材伐始祭','大麻暦頒布始祭','大麻暦奉製終了祭','大麻修祓式']
];
function related(a,b){return relatedGroups.reduce((n,g)=>n+Number(g.includes(a)&&g.includes(b)),0);}
function plausible(topic,items){return shuffle(items).sort((a,b)=>related(topic,b.name)-related(topic,a.name));}
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function unique(a){return [...new Set(a)];}
// Alternative wording based on the existing festival summaries; no new facts.
const purposeVariants={
 '元始祭':['新年に際し、皇位の末永い継承を願う。','一年の始まりに皇位が永く続くよう祈願する。'],
 '建国記念祭':['神武天皇の即位に由来する建国を祝い、国の平安と発展を願う。','国の始まりを祝い、国家の平安と発展を祈る。'],
 '祈年祭':['春の農作業が始まる頃、その年の農作物の豊かな実りを願う。','その年の五穀豊穣を願い、春の耕作開始に際して行う。'],
 '天長祭':['天皇陛下のお誕生日に、御長寿と国民の平安を願う。','天皇陛下の誕生日を祝うとともに、国民が平穏に暮らせるよう祈る。'],
 '御園祭':['神事に用いる野菜や果物が豊かに育ち、農作業が安全に進むよう祈る。','祭典に供える青果の豊作と、それを育てる作業の安全を願う。'],
 '神田下種祭':['祭典に供える米を育てるため、神田で種蒔きを行う。','神田において、祭典用の米の栽培を種蒔きから始める。'],
 '神御衣奉織始祭':['神御衣に用いる絹布と麻布の織り始めに、無事の完成を願う。','絹と麻の神御衣の製作を始めるにあたり、織物の完成を祈る。'],
 '神御衣奉織鎮謝祭':['神御衣に用いる絹布と麻布の織り上がりに感謝する。','絹と麻の神御衣を無事に織り終えたことに感謝する。'],
 '風日祈祭':['風雨の災害が起きず、天候に恵まれて農作物が実るよう祈る。','農作物の実りのため、風雨による被害を防ぎ、順調な天候を願う。'],
 '神御衣祭':['絹の和妙と麻の荒妙を皇大神宮および荒祭宮に奉る。','皇大神宮と荒祭宮に、絹と麻で織られた神御衣を供える。'],
 '御酒殿祭':['祭典に供える神酒が無事に醸造され、酒造業が発展するよう祈る。','神酒造りが順調に進むことと、酒造業の繁栄を願う。'],
 '月次祭':['年に二度行われる三節祭の一つで、皇室や国家、国民の安泰と豊作を願う。','三節祭を構成する祭典のうち、年二回、皇室・国・国民の安泰と豊作を祈る。'],
 '抜穂祭':['祭典に供える御料米の初穂を刈り取る。','祭典に用いる米の初穂を収穫する。'],
 '御塩殿祭':['神事に用いる堅塩の製造に際し、塩業の繁栄を願う。','祭典に供える堅塩を作ることに関連し、塩業の発展を祈る。'],
 '神嘗祭':['その年の新穀を天照大御神に初めてお供えし、恵みに感謝する。','天照大御神に新たに収穫した穀物を初めて奉り、その恵みに感謝をささげる。'],
 '新嘗祭':['宮中の収穫感謝の祭典に合わせ、神宮でも神饌を供え、勅使が奉幣を行う。','宮中の収穫に感謝する祭典に合わせて、神饌の奉納と勅使による奉幣を行う。'],
 '大麻暦奉製始祭':['神宮大麻と神宮暦の製作に取りかかる際、その無事を願う。','神宮大麻および神宮暦の奉製開始にあたり、製作が無事に進むよう祈る。'],
 '大麻暦頒布終了祭':['神宮大麻と神宮暦を全国に頒布し終えたことを奉告する。','全国への神宮大麻・神宮暦の頒布が完了したことを報告する。'],
 '大麻用材伐始祭':['神宮大麻の材料となる木材を切り出し始める。','神宮大麻に用いる木材の伐採に取りかかる。'],
 '大麻暦頒布始祭':['神宮大麻と神宮暦の全国への頒布を前に、神社庁の代表者らが参列する。','神社庁の代表者らが参列し、神宮大麻・神宮暦の全国頒布に先立って行う。'],
 '大麻暦奉製終了祭':['神宮大麻および神宮暦の製作が無事に終わったことを奉告する。','神宮大麻と神宮暦を無事に作り終えたことを報告する。'],
 '大麻修祓式':['作られた神札やお守りなどを祓い清める。','奉製を終えた神札やお守りなどのお祓いを行う。'],
 '日別朝夕大御饌祭':['外宮の御饌殿にて神々に食事をお供えし、国と民の平安を願う。','神々への食事の奉納を外宮の御饌殿で行い、国と民の安泰を祈る。']
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
// Check every festival name, not just the current answer. No explicit festival
// title may appear in a purpose used before the answer is revealed.
function mentionsFestival(text){return festivals.some(f=>text.includes(f.name));}
function safeDescriptions(f){return unique([f.purpose,...(purposeVariants[f.name]||[]),...(f.variants||[])]).filter(t=>!mentionsFestival(t));}
function bank(){
 factCache=new WeakMap();
 quizPurposes=new Map(festivals.map(f=>{
  const variants=safeDescriptions(f);
  if(!variants.length)throw new Error(`祭典名を含まない趣旨が未登録です：${f.name}`);
  return [f.name,pick(variants)];
 }));
 return festivals.flatMap(f=>{
 const other=festivals.filter(x=>x!==f);
 const purpose=quizPurposes.get(f.name);
 const n=name(f),d=f.date;
 const explanation=`${n}\n日程：${d}\n趣旨：${f.purpose}`;
 const dateSuffix='（年間の恒例日程全体）';
 return [
 {type:'日付 → 祭典名',question:pick([`恒例日程が「${d}」の祭典はどれですか？`,`「${d}」に執り行われる祭典を選んでください。`,`次の日程に該当する祭典は何ですか？\n\n${d}`])+dateSuffix,answer:n,wrong:other.filter(x=>x.date!==d).map(name),explanation},
 {type:'祭典名 → 日付',question:pick([`${n}の恒例日程はいつですか？`,`${n}が行われる日程を選んでください。`,`次の祭典は、例年いつ執り行われますか？\n\n${n}`]),answer:d,wrong:other.map(x=>x.date),explanation},
 {type:'趣旨 → 祭典名',question:pick([`次の趣旨に該当する祭典はどれですか？\n\n${purpose}`,`${purpose}\n\nこの祭典は何ですか？`,`次の説明に当てはまる祭典を選んでください。\n\n${purpose}`]),answer:n,wrong:other.filter(x=>!purpose.includes(x.name)).map(name),explanation},
 {type:'祭典名 → 日付と趣旨',question:pick([`${n}の日程と趣旨の正しい組み合わせはどれですか？`,`${n}について、行われる日程と目的がともに正しいものを選んでください。`,`次の祭典の説明として正しいものはどれですか？（日程・趣旨）\n\n${n}`]),answer:full(f),wrong:other.map(full),explanation}
 ].filter(q=>{
  // Date questions with identical full annual schedules have multiple correct answers.
  if(q.type==='日付 → 祭典名'&&other.some(x=>x.date===d))return false;
  // The name itself gives the answer in this case.
  if(f.name==='一月十一日御饌'&&q.type!=='趣旨 → 祭典名')return false;
  return true;
 }).map(q=>({...q,topic:f.name}));
});}
// Closely connected rites must not be adjacent. These are editorial learning groups.
const sequenceGroups=[
 ["山口祭", "木本祭", "御杣始祭", "御樋代木奉曳式", "御船代祭"],
 ["御木曳初式", "木造始祭", "仮御樋代木伐採式", "御木曳の方法"],
 ["神宮の宮社数","神宮の別宮数"], ["内宮の御祭神","外宮の御祭神"], ["遷宮周期","第63回遷宮の年","遷宮の創始","常若の意味","宇治橋の架け替え"], ["神宮大麻の祀り方","神宮大麻の頒布経路","大麻暦頒布始祭","大麻暦頒布終了祭"],
 ['歳旦祭','元始祭','一月十一日御饌'],
 ['昭和天皇祭遙拝','神武天皇祭遙拝','春季皇霊祭遙拝','秋季皇霊祭遙拝'],
 ['興玉神祭','御卜','月次祭','神嘗祭','大祓'],
 ['神御衣奉織始祭','神御衣奉織鎮謝祭','神御衣祭'],
 ['大麻暦奉製始祭','大麻暦頒布終了祭','大麻用材伐始祭','大麻暦頒布始祭','大麻暦奉製終了祭','大麻修祓式'],
 ['神田下種祭','抜穂祭','神嘗祭','新嘗祭'],
 ['神嘗祭','新嘗祭','月次祭']
];
const MIN_BETWEEN=10;
function sameSeries(a,b){return [...sequenceGroups,...relatedGroups].some(g=>g.includes(a)&&g.includes(b));}
function compatible(previous,next){
 if(!previous)return true;
 if((previous.topic||previous.answer)===(next.topic||next.answer)||previous.answer===next.answer)return false;
 if(previous.topic&&next.topic&&sameSeries(previous.topic,next.topic))return false;
 // Keep successive supplemental questions apart, and alternate annual question formats.
 if(previous.category&&previous.category===next.category)return false;
 if(previous.type===next.type)return false;
 // Check actual displayed choices of the preceding question, in the reverse direction too.
 if((previous.options||[]).some(value=>matchesTopicFact(next,value)))return false;
 if(matchesTopicFact(previous,next.answer))return false;
 const revealed=[previous.question,previous.answer,previous.explanation].filter(Boolean).join('\n');
 const nextText=[next.question,next.answer,next.explanation].filter(Boolean).join('\n');
 if(previous.topic&&next.topic&&(nextText.includes(previous.topic)||revealed.includes(next.topic)))return false;
 if(previous.answer&&next.question.includes(previous.answer))return false;
 if(next.answer&&revealed.includes(next.answer))return false;
 return true;
}
function selectQuestions(pool,total,count){
 const groups=new Map();
 for(const q of pool){const key=q.topic||q.answer;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(q);}
 for(const [key,items] of groups)groups.set(key,shuffle(items));
 const result=[],used=new Set(),lastSeen=new Map();
 while(result.length<total){
  const last=result[result.length-1];
  const active=[...groups.keys()].filter(key=>groups.get(key).length);
  if(!active.length)break;
  if(active.every(key=>used.has(key)))used.clear();
  const eligible=shuffle(active.filter(key=>!used.has(key)&&(!lastSeen.has(key)||result.length-lastSeen.get(key)>MIN_BETWEEN)));
  let chosen=null;
  for(const key of eligible){
   const items=groups.get(key),prior=lastSeen.has(key)?result[lastSeen.get(key)]:null;
   // If the festival repeats, prefer a different knowledge aspect rather than a reversed question.
   const aspect=q=>q.type==='日付 → 祭典名'||q.type==='祭典名 → 日付'?'date':q.type==='趣旨 → 祭典名'?'purpose':'both';
   const candidates=items.map((q,index)=>({q,index})).filter(({q})=>compatible(last,q)&&(!prior||aspect(prior)!==aspect(q)));
   if(prior)candidates.sort((a,b)=>Number(aspect(a.q)==='both')-Number(aspect(b.q)==='both'));
   for(const {q,index} of candidates){
    const wrong=wrongOptions(q,count,last);if(!wrong)continue;
    chosen={key,index,question:makeQuestion(q,count,last,wrong)};break;
   }
   if(chosen)break;
  }
  if(!chosen)return null;
  lastSeen.set(chosen.key,result.length);
  groups.get(chosen.key).splice(chosen.index,1);result.push(chosen.question);used.add(chosen.key);
 }
 return result.length===total?result:null;
}
function mixedPool(pool){
 const selected=[];
 for(const [category,quota] of [['annual',16],['sengu',4],['basic',4],['shokukai',6]]){
  const items=pool.filter(q=>(q.category||'annual')===category);
  const topics=category==='shokukai' ? [...shuffle(unique(items.filter(q=>q.group==='rank').map(q=>q.topic))).slice(0,4), '祭主：現任','祭主：前任'] : shuffle(unique(items.map(q=>q.topic))).slice(0,quota);
  if(topics.length<quota)return [];
  selected.push(...items.filter(q=>topics.includes(q.topic)));
 }
 return selected;
}
// 時事編：固定の分野配分とランダム抽出。前問の答えがヒントにならないようにする。
const NEWS_QUOTAS = [['国内・社会',5],['国際情勢',4],['政治・経済',5],['神宮・皇室・三重県',6],['スポーツ',4],['IT・デジタル',4],['科学・文化',2]];
function newsKey(s){return String(s||'').normalize('NFKC').replace(/\([ぁ-ゖー・／\/\s]+\)/g,'').trim();}
function newsContains(text,value){const v=newsKey(value);return v.length>=3&&newsKey(text).includes(v);}
function generateNews(count){
 for(let trial=0;trial<200;trial++){
  const left=new Map(NEWS_QUOTAS),used=new Set(),usedAnswers=new Set(),result=[],seen=new Map();
  while(result.length<TOTAL){
   const prev=result.at(-1);
   const cats=shuffle([...left.keys()].filter(k=>left.get(k)>0&&(!prev||k!==prev.type)));
   let chosen=null;
   for(const cat of cats){
    const candidates=shuffle(news.filter(q=>q.type===cat&&!used.has(q.id)&&!usedAnswers.has(newsKey(q.answer))));
    const priority=new Map(candidates.map(q=>[q.id,Math.random()**(q.recent?0.45:1)]));
    // Prefer fresh subject groups during a round, but allow distant repeats.
    candidates.sort((a,b)=>(seen.get(a.series)||0)-(seen.get(b.series)||0)||priority.get(b.id)-priority.get(a.id));
    for(const q of candidates){
     if(prev&&(q.series===prev.series||prev.options.some(v=>newsKey(v)===newsKey(q.answer))||newsContains(prev.question+' '+prev.explanation+newsAbbreviationNotes(prev),q.answer)||newsContains(q.question,prev.answer)))continue;
     const wrong=shuffle(q.wrong.filter(v=>!prev||newsKey(v)!==newsKey(prev.answer))).slice(0,count-1);
     if(wrong.length!==count-1)continue;
     chosen={...q,options:shuffle([q.answer,...wrong])};break;
    }
    if(chosen)break;
   }
   if(!chosen)break;
   result.push(chosen);used.add(chosen.id);usedAnswers.add(newsKey(chosen.answer));seen.set(chosen.series,(seen.get(chosen.series)||0)+1);left.set(chosen.type,left.get(chosen.type)-1);
  }
  if(result.length===TOTAL)return result;
 }
 return null;
}

let questions=[],pos=0,score=0,attempted=false,solved=false,markTimer;
function screen(id){for(const x of ['splash','start','quiz','result'])$(x).hidden=x!==id;window.scrollTo(0,0);}
function mark(correct){clearTimeout(markTimer);const el=$('mark');el.innerHTML=correct?'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#c43d31" stroke-width="9"/></svg>':'<svg viewBox="0 0 100 100"><path d="M20 20L80 80M80 20L20 80" stroke="#345e9a" stroke-width="9" stroke-linecap="round"/></svg>';el.hidden=false;markTimer=setTimeout(()=>{el.hidden=true},850);}
// Avoid repeated dates or purposes in the same combination question.
// Each distractor is a real pair from the existing festival data.
// Compare answer text independently of display readings.
function answerKey(text){return String(text||'').normalize('NFKC').replace(/\([ぁ-ゖー・／\/\s]+\)/g,'').trim();}
// A festival's name, complete schedule and all known wording variants are
// knowledge facts, even when the previous question asked only one of them.
let factCache=new WeakMap();
function topicFacts(q){
 if(factCache.has(q))return factCache.get(q);
 const f=festivals.find(f=>f.name===q.topic);
 const names=[],values=[q.answer];
 if(f){names.push(f.name);values.push(f.date,f.purpose,quizPurposes.get(f.name),...safeDescriptions(f));}
 else if(q.category==='sengu'){
  names.push(q.topic);
  const schedule=String(q.explanation||'').split('\n').find(line=>/^第63回の日程：|^20\d{2}年\d/.test(line));
  if(schedule)values.push(schedule.replace(/^第63回の日程：/,''));
 }
 // Answers from all question formats for the same supplementary theme.
 if(!f)for(const item of [...window.SUPPLEMENT,...window.SHOKUKAI])if(item.topic===q.topic)values.push(item.answer);
 const facts={names:names.filter(Boolean).map(answerKey),values:new Set(values.filter(Boolean).flatMap(v=>answerKey(v).split('\n').map(x=>x.trim())).filter(Boolean))};
 factCache.set(q,facts);return facts;
}
function matchesTopicFact(q,value){
 if(!q)return false;
 const key=answerKey(value),lines=key.split('\n').map(x=>x.trim());
 const facts=topicFacts(q);
 return facts.names.some(n=>key.includes(n))||lines.some(line=>facts.values.has(line));
}
function previousDistractor(previous,value){return matchesTopicFact(previous,value);}
function combinationWrong(q,count,previous){
 const [date,purpose]=q.answer.split('\n');
 const allowed=new Set(q.wrong);
 const items=plausible(q.topic,festivals.filter(f=>allowed.has(full(f))&&!previousDistractor(previous,full(f))&&f.date!==date&&quizPurposes.get(f.name)!==purpose));
 const dates=new Set([date]),purposes=new Set([purpose]),result=[];
 for(const f of items){
  if(dates.has(f.date)||purposes.has(quizPurposes.get(f.name)))continue;
  result.push(full(f));dates.add(f.date);purposes.add(quizPurposes.get(f.name));
  if(result.length===count-1)return result;
 }
 return null;
}
function wrongOptions(q,count,previous=null){
 if(q.type==='祭典名 → 日付と趣旨')return combinationWrong(q,count,previous);
 if(q.type==='趣旨 → 祭典名'){
  const allowed=new Set(q.wrong);
  const wrong=plausible(q.topic,festivals.filter(f=>allowed.has(name(f))&&!q.question.includes(f.name)&&!previousDistractor(previous,name(f)))).map(name).slice(0,count-1);
  return wrong.length===count-1?wrong:null;
 }
 const wrong=shuffle(unique(q.wrong).filter(x=>x!==q.answer&&!previousDistractor(previous,x))).slice(0,count-1);
 return wrong.length===count-1?wrong:null;
}
function makeQuestion(q,count,previous=null,prepared=null){
 const wrong=prepared||wrongOptions(q,count,previous);if(!wrong)throw new Error('選択肢を作成できませんでした。');
 const options=shuffle([q.answer,...wrong]);
 if(q.type==='祭典名 → 日付と趣旨'&&options.some(mentionsFestival))throw new Error('選択肢に祭典名が含まれています。');
 if(q.type==='趣旨 → 祭典名'&&mentionsFestival(q.question))throw new Error('問題文に祭典名が含まれています。');
 return {...q,options};
}
function render(){const q=questions[pos];attempted=false;solved=false;$('mark').hidden=true;$('counter').textContent=`第 ${pos+1} 問 / ${TOTAL} 問`;$('progress').value=pos+1;$('type').textContent=q.type||'時事問題';$('question').textContent=displayQuizText(q,q.question);$('question').style.whiteSpace='pre-line';$('feedback').hidden=true;$('explanation').hidden=true;$('next').hidden=true;$('answers').replaceChildren();for(const opt of q.options){const button=document.createElement('button');button.type='button';button.className='answer';button.textContent=displayQuizText(q,opt);button.addEventListener('click',()=>answer(button,opt));$('answers').append(button);}window.scrollTo(0,0);$('question').focus({preventScroll:true});}
// Reading notes are display-only; never used as answer keys or distractors.
function explanationText(q){
 if(q.category==='news')return '解説\n'+withNewsReadings(q.explanation)+newsAbbreviationNotes(q);
 if(q.category==='yoji'||q.category==='kanyou')return '解説\n'+q.explanation;
 if(q.category==='shokukai')return withReadings('解説\n'+q.explanation);
 const notes=[];
 const raw=q.explanation;
 if(/大麻/.test(q.topic+' '+raw))notes.push('読み方：大麻（おおぬさ／たいま）。伊勢神宮崇敬会の会報では、オオヌサを正式な読み、タイマを通称と説明しています。神宮公式サイトでの神宮大麻や祭典名の読みは「たいま」です。');
 if(q.topic==='祈年祭')notes.push('別称：としごいのまつり（神宮公式資料）。');
 if(q.topic==='大祓')notes.push('読み方：公式サイトでは「おおはらい」、神宮司庁のパンフレットでは「おおはらえ」と表記。');
 if(q.topic==='大麻修祓式')notes.push('祭典名の読み：神宮公式サイトは「たいましゅはつしき」、宮城県神社庁の資料では「たいましゅばつしき」。');
 if(q.topic==='日別朝夕大御饌祭')notes.push('別称：常典御饌（じょうてんみけ）。');
 return withReadings('解説\n'+raw)+(notes.length?'\n\n'+notes.join('\n'):'');
}
function answer(button,opt){if(solved||button.disabled)return;const q=questions[pos];const ok=opt===q.answer;mark(ok);const f=$('feedback');f.hidden=false;f.className=ok?'correct':'wrong';f.textContent=ok?'正解！':'不正解。もう一度選んでください。';if(!ok){attempted=true;button.disabled=true;button.classList.add('wrong');return;}solved=true;if(!attempted)score++;button.classList.add('correct');for(const b of $('answers').children)b.disabled=true;$('explanation').textContent=explanationText(q);$('explanation').hidden=false;$('next').textContent=pos===TOTAL-1?'結果を見る':'次の問題へ';$('next').hidden=false;}
$('enter').addEventListener('click',()=>screen('start'));
$('startQuiz').addEventListener('click',()=>{const mode=document.querySelector('input[name=mode]:checked').value;const count=Number(document.querySelector('input[name=count]:checked').value);if(mode==='news'){const selected=generateNews(count);if(!selected){alert('時事編の問題を作成できませんでした。');return;}questions=selected;pos=0;score=0;$('modeLabel').textContent='時事編';screen('quiz');render();return;}if(mode==='yoji'||mode==='kanyou'){const label=mode==='yoji'?'四字熟語':'慣用句';let selected;try{selected=(mode==='yoji'?window.YojiQuiz:window.KanyouQuiz).generate(count);}catch(error){console.error(error);}if(!selected){alert(label+'の問題を作成できませんでした。');return;}questions=selected;pos=0;score=0;$('modeLabel').textContent=label+'編';screen('quiz');render();return;}const pool=(mode==='matsuri'?[...bank(),...window.SUPPLEMENT,...window.SHOKUKAI]:news).filter(q=>wrongOptions(q,count)!==null);if(pool.length<TOTAL){alert('問題が30問に達していません。');return;}let selected=null;for(let i=0;i<100&&!selected;i++)selected=selectQuestions(mode==='matsuri'?mixedPool(pool):pool,TOTAL,count);if(!selected){alert('直前の問題がヒントにならない出題順を作れませんでした。');return;}questions=selected;pos=0;score=0;$('modeLabel').textContent=mode==='matsuri'?'祭編':'時事編';screen('quiz');render();});
$('next').addEventListener('click',()=>{if(!solved)return;if(pos===TOTAL-1){$('score').textContent=score;$('rate').textContent=`一発正解率 ${Math.round(score/TOTAL*100)}%`;$('mark').hidden=true;screen('result');}else{pos++;render();}});
$('retry').addEventListener('click',()=>screen('start'));
screen('splash');
window.QUIZ_READY=true;
