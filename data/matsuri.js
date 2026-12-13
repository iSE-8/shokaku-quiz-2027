// 問題データ：神宮公式「年間行事 恒例祭典」を基にした学習用の要約。
// 日程は恒例日程。年ごとの変更は公式カレンダーで確認すること。
// 出典：https://www.isejingu.or.jp/ritual/annual/ （2026-12-06 確認）
window.MATSURI = [
  {name:'元始祭',reading:'げんしさい',date:'1月3日',purpose:'年の初めに皇位が永く続くことを祈る。'},
  {name:'建国記念祭',reading:'けんこくきねんさい',date:'2月11日',purpose:'神武天皇の即位にちなむ建国を祝い、国の平安と発展を祈る。'},
  {name:'祈年祭',reading:'きねんさい／としごいのまつり',date:'2月17日〜23日',purpose:'春の耕作開始にあたり五穀豊穣を祈る。'},
  {name:'天長祭',reading:'てんちょうさい',date:'2月23日',purpose:'天皇陛下の誕生日を祝い、御長寿と国民の平安を祈る。'},
  {name:'御園祭',reading:'みそのさい',date:'春分の日',purpose:'祭典に供える野菜・果物の豊作と農作業の安全を祈る。'},
  {name:'神田下種祭',reading:'しんでんげしゅさい',date:'4月上旬',purpose:'祭典用の米を育てるため、神田に種を蒔く。'},
  {name:'神御衣奉織始祭',reading:'かんみそほうしょくはじめさい',date:'5月1日・10月1日',purpose:'神御衣の絹布と麻布を織り始める際に、その完成を祈る。'},
  {name:'神御衣奉織鎮謝祭',reading:'かんみそほうしょくちんしゃさい',date:'5月13日・10月13日',purpose:'神御衣の絹布と麻布が織り上がったことに感謝する。'},
  {name:'風日祈祭',reading:'かざひのみさい',date:'5月14日・8月4日',purpose:'風雨による災害を避け、順調な天候と農作物の実りを祈る。'},
  {name:'神御衣祭',reading:'かんみそさい',date:'5月14日・10月14日',purpose:'皇大神宮と荒祭宮に絹布の和妙と麻布の荒妙を奉る。'},
  {name:'御酒殿祭',reading:'みさかどのさい',date:'6月1日・10月1日・12月1日',purpose:'祭典用の神酒の醸造が順調に進むことと酒造業の発展を祈る。'},
  {name:'月次祭',reading:'つきなみさい',date:'6月15日〜25日・12月15日〜25日',purpose:'神嘗祭とともに三節祭を構成する年2回の祭典で、皇室・国・国民の安泰や豊作を祈る。'},
  {name:'抜穂祭',reading:'ぬいぼさい',date:'9月上旬',purpose:'神嘗祭などに用いる御料米の初穂を収穫する。'},
  {name:'御塩殿祭',reading:'みしおどのさい',date:'10月5日',purpose:'祭典に用いる堅塩の製造に際して、塩業の発展を祈る。'},
  {name:'神嘗祭',reading:'かんなめさい',date:'10月15日〜25日',purpose:'その年に収穫した新穀を初めて天照大御神に奉り、恵みに感謝する。'},
  {name:'新嘗祭',reading:'にいなめさい',date:'11月23日〜29日',purpose:'宮中の新嘗祭に合わせ、神宮でも神饌を供え、勅使による奉幣を行う。'},
  {name:'大麻暦奉製始祭',reading:'たいまれきほうせいはじめさい',date:'1月上旬',purpose:'神宮大麻と神宮暦の製作を開始する際に、無事の奉製を祈る。'},
  {name:'大麻暦頒布終了祭',reading:'たいまれきはんぷしゅうりょうさい',date:'3月5日',purpose:'全国への神宮大麻と神宮暦の頒布が終わったことを奉告する。'},
  {name:'大麻用材伐始祭',reading:'たいまようざいきりはじめさい',date:'4月中旬',purpose:'神宮大麻に使う木材の伐採を始める。'},
  {name:'大麻暦頒布始祭',reading:'たいまれきはんぷはじめさい',date:'9月17日',purpose:'全国への神宮大麻と神宮暦の頒布に先立ち、神社庁代表者らが参列する。'},
  {name:'大麻暦奉製終了祭',reading:'たいまれきほうせいしゅうりょうさい',date:'12月下旬',purpose:'神宮大麻と神宮暦の製作が無事に完了したことを奉告する。'},
  {name:'大麻修祓式',reading:'たいましゅはつしき／たいましゅばつしき',date:'随時',purpose:'奉製された神札やお守りなどを祓い清める。'},
  {name:'日別朝夕大御饌祭',reading:'ひごとあさゆうおおみけさい',date:'毎日（朝・夕）',purpose:'外宮の御饌殿で神々に食事を奉り、国と民の安泰を祈る。'},
  {"name":"歳旦祭","reading":"さいたんさい","date":"1月1日","purpose":"新年を迎え、皇室の繁栄や豊作、国と人々の平安を願う。","variants":["年の最初に若水や山海の食物を神々に供え、新しい年の幸せを祈る。","新しい年の始まりを祝い、国家の発展と五穀豊穣を願う。"]},
  {"name":"昭和天皇祭遙拝","reading":"しょうわてんのうさいようはい","date":"1月7日","purpose":"昭和天皇をお祀りする宮中の祭典に合わせ、神宮から遙拝する。","variants":["昭和天皇の祭祀に合わせて、大宮司以下が皇居の方を拝する。"]},
  {"name":"一月十一日御饌","reading":"いちがつじゅういちにちみけ","date":"1月11日","purpose":"内宮の四丈殿で諸宮社の神々に食事を供え、五丈殿では東遊を奏する。","variants":["年に一度、諸宮社の神々が天照大御神とともに食事をされる祭典で、東遊も奏される。"]},
  {"name":"大祓","reading":"おおはらい／おおはらえ","date":"1月31日・4月30日・5月31日・6月30日・9月30日・10月31日・11月30日・12月31日","purpose":"主要な祭典や新年に先立って神職と楽師を祓い清める。6月末と12月末には職員も対象となる。","variants":["神職や楽師を清める儀式で、六月末と十二月末には神宮の職員も祓いを受ける。"]},
  {"name":"春季皇霊祭遙拝","reading":"しゅんきこうれいさいようはい","date":"春分の日","purpose":"春の節目に、歴代天皇や皇族の御霊を祀る皇居の祭典に合わせて遙拝する。","variants":["春に皇霊殿で執り行われる皇室の祖先の祭祀に合わせ、神宮から拝礼する。"]},
  {"name":"神武天皇祭遙拝","reading":"じんむてんのうさいようはい","date":"4月3日","purpose":"初代天皇を祀る皇霊殿の祭典に合わせ、神宮から遙拝する。","variants":["宮中で初代天皇をお祀りする祭祀に際して、大宮司以下が遙拝する。"]},
  {"name":"興玉神祭","reading":"おきたまのかみさい","date":"6月15日・10月15日・12月15日","purpose":"内宮の御垣内の北西に鎮座する地主神を、重要な恒例祭典に先立ちお祀りする。","variants":["三節祭の奉仕に際し、内宮の御垣内の北西に祀られる土地の神にお祭りを奉仕する。"]},
  {"name":"御卜","reading":"みうら","date":"6月15日・10月15日・12月15日","purpose":"三節祭を奉仕する神職が神の御心にかなうか、祭典直前にうかがう。","variants":["重要な恒例祭典を前に、奉仕する神職について神意をうかがう行事。"]},
  {"name":"秋季皇霊祭遙拝","reading":"しゅうきこうれいさいようはい","date":"秋分の日","purpose":"秋の節目に、歴代天皇や皇族の御霊を祀る皇居の祭典に合わせて遙拝する。","variants":["秋に皇霊殿で行われる皇室の祖先の祭祀に合わせ、神宮から拝礼する。"]}
];

// 追加問題：各問に神宮公式資料の参照先を記録。
window.SUPPLEMENT = [
  {
    "topic": "山口祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "山の入口に鎮まる神を祀り、造営用の木材を安全に伐り出せるよう願う。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "山口祭",
    "wrong": [
      "木本祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御船代祭",
      "御木曳初式",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "山口祭（やまぐちさい）\n第63回の日程：2025年5月2日（両正宮）\n山の入口に鎮まる神を祀り、造営用の木材を安全に伐り出せるよう願う。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "木本祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "心御柱に用いる木を伐採する前に、木の根元の神を祀る。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "木本祭",
    "wrong": [
      "山口祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御船代祭",
      "御木曳初式",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "木本祭（このもとさい）\n第63回の日程：2025年5月2日（両正宮）\n心御柱に用いる木を伐採する前に、木の根元の神を祀る。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御杣始祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "木曽の御杣山で造営用材の伐採を正式に始める。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "御杣始祭",
    "wrong": [
      "山口祭",
      "木本祭",
      "御樋代木奉曳式",
      "御船代祭",
      "御木曳初式",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "御杣始祭（みそまはじめさい）\n第63回の日程：2025年6月3日（両正宮）\n木曽の御杣山で造営用材の伐採を正式に始める。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御杣始祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の御杣始祭は、いつ行われましたか？（内宮・外宮の両正宮の日程）",
    "answer": "2025年6月3日（両正宮）",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月9日（内宮）・6月10日（外宮）",
      "2025年9月17日（内宮）・9月19日（外宮）",
      "2026年4月12日（内宮）・4月13日（外宮）",
      "2026年4月21日（両正宮）",
      "2026年5月17日"
    ],
    "explanation": "御杣始祭（みそまはじめさい）\n2025年6月3日（両正宮）\n木曽の御杣山で造営用材の伐採を正式に始める。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御樋代木奉曳式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "御神体を納める器のために伐り出した木を両宮の五丈殿前へ曳き入れる。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "御樋代木奉曳式",
    "wrong": [
      "山口祭",
      "木本祭",
      "御杣始祭",
      "御船代祭",
      "御木曳初式",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "御樋代木奉曳式（みひしろぎほうえいしき）\n第63回の日程：2025年6月9日（内宮）・6月10日（外宮）\n御神体を納める器のために伐り出した木を両宮の五丈殿前へ曳き入れる。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御樋代木奉曳式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の御樋代木奉曳式は、いつ行われましたか？（内宮・外宮の両正宮の日程）",
    "answer": "2025年6月9日（内宮）・6月10日（外宮）",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月3日（両正宮）",
      "2025年9月17日（内宮）・9月19日（外宮）",
      "2026年4月12日（内宮）・4月13日（外宮）",
      "2026年4月21日（両正宮）",
      "2026年5月17日"
    ],
    "explanation": "御樋代木奉曳式（みひしろぎほうえいしき）\n2025年6月9日（内宮）・6月10日（外宮）\n御神体を納める器のために伐り出した木を両宮の五丈殿前へ曳き入れる。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御船代祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "御樋代を納める外側の器に使う木を宮域内で伐り出す。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "御船代祭",
    "wrong": [
      "山口祭",
      "木本祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御木曳初式",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "御船代祭（みふなしろさい）\n第63回の日程：2025年9月17日（内宮）・9月19日（外宮）\n御樋代を納める外側の器に使う木を宮域内で伐り出す。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御船代祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の御船代祭は、いつ行われましたか？（内宮・外宮の両正宮の日程）",
    "answer": "2025年9月17日（内宮）・9月19日（外宮）",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月3日（両正宮）",
      "2025年6月9日（内宮）・6月10日（外宮）",
      "2026年4月12日（内宮）・4月13日（外宮）",
      "2026年4月21日（両正宮）",
      "2026年5月17日"
    ],
    "explanation": "御船代祭（みふなしろさい）\n2025年9月17日（内宮）・9月19日（外宮）\n御樋代を納める外側の器に使う木を宮域内で伐り出す。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御木曳初式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "旧神領民が造営用材のうち役木を両宮の神域へ曳き入れる。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "御木曳初式",
    "wrong": [
      "山口祭",
      "木本祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御船代祭",
      "木造始祭",
      "仮御樋代木伐採式"
    ],
    "explanation": "御木曳初式（おきひきぞめしき）\n第63回の日程：2026年4月12日（内宮）・4月13日（外宮）\n旧神領民が造営用材のうち役木を両宮の神域へ曳き入れる。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御木曳初式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の御木曳初式は、いつ行われましたか？（内宮・外宮の両正宮の日程）",
    "answer": "2026年4月12日（内宮）・4月13日（外宮）",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月3日（両正宮）",
      "2025年6月9日（内宮）・6月10日（外宮）",
      "2025年9月17日（内宮）・9月19日（外宮）",
      "2026年4月21日（両正宮）",
      "2026年5月17日"
    ],
    "explanation": "御木曳初式（おきひきぞめしき）\n2026年4月12日（内宮）・4月13日（外宮）\n旧神領民が造営用材のうち役木を両宮の神域へ曳き入れる。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "木造始祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "造営工事の開始にあたり、小工が木材に忌斧を入れる所作を行う。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "木造始祭",
    "wrong": [
      "山口祭",
      "木本祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御船代祭",
      "御木曳初式",
      "仮御樋代木伐採式"
    ],
    "explanation": "木造始祭（こづくりはじめさい）\n第63回の日程：2026年4月21日（両正宮）\n造営工事の開始にあたり、小工が木材に忌斧を入れる所作を行う。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "木造始祭",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の木造始祭は、いつ行われましたか？（内宮・外宮の両正宮の日程）",
    "answer": "2026年4月21日（両正宮）",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月3日（両正宮）",
      "2025年6月9日（内宮）・6月10日（外宮）",
      "2025年9月17日（内宮）・9月19日（外宮）",
      "2026年4月12日（内宮）・4月13日（外宮）",
      "2026年5月17日"
    ],
    "explanation": "木造始祭（こづくりはじめさい）\n2026年4月21日（両正宮）\n造営工事の開始にあたり、小工が木材に忌斧を入れる所作を行う。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "仮御樋代木伐採式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "神様が新殿へお遷りになる際に御神体を一時的に納める器の用材を伐り出す。\n\n第63回式年遷宮に関わるこの祭典・行事は何ですか？",
    "answer": "仮御樋代木伐採式",
    "wrong": [
      "山口祭",
      "木本祭",
      "御杣始祭",
      "御樋代木奉曳式",
      "御船代祭",
      "御木曳初式",
      "木造始祭"
    ],
    "explanation": "仮御樋代木伐採式（かりみひしろぎばっさいしき）\n第63回の日程：2026年5月17日\n神様が新殿へお遷りになる際に御神体を一時的に納める器の用材を伐り出す。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "仮御樋代木伐採式",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "第63回式年遷宮の仮御樋代木伐採式は、いつ行われましたか？",
    "answer": "2026年5月17日",
    "wrong": [
      "2025年5月2日（両正宮）",
      "2025年6月3日（両正宮）",
      "2025年6月9日（内宮）・6月10日（外宮）",
      "2025年9月17日（内宮）・9月19日（外宮）",
      "2026年4月12日（内宮）・4月13日（外宮）",
      "2026年4月21日（両正宮）"
    ],
    "explanation": "仮御樋代木伐採式（かりみひしろぎばっさいしき）\n2026年5月17日\n神様が新殿へお遷りになる際に御神体を一時的に納める器の用材を伐り出す。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "御木曳の方法",
    "category": "sengu",
    "type": "式年遷宮",
    "question": "造営用材を運ぶ伝統行事で、内宮と外宮の運搬方法の組み合わせはどれですか？",
    "answer": "内宮：川曳／外宮：陸曳",
    "wrong": [
      "内宮：陸曳／外宮：川曳",
      "両宮とも川曳",
      "両宮とも陸曳",
      "内宮：船による海上輸送／外宮：陸曳"
    ],
    "explanation": "内宮では五十鈴川を使い、外宮では車を用いて陸路を曳く。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/schedule.html"
  },
  {
    "topic": "遷宮周期",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "式年遷宮は原則として何年ごとに行われますか？",
    "answer": "20年",
    "wrong": [
      "10年",
      "15年",
      "25年",
      "30年"
    ],
    "explanation": "社殿や御装束・神宝を新調する祭事は20年を周期とする。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/about.html"
  },
  {
    "topic": "第63回遷宮の年",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "第63回神宮式年遷宮の中心儀式が予定されているのはいつですか？",
    "answer": "2033年（令和15年）秋",
    "wrong": [
      "2029年（令和11年）秋",
      "2031年（令和13年）秋",
      "2032年（令和14年）秋",
      "2035年（令和17年）秋"
    ],
    "explanation": "第63回の中心儀式である遷御は2033年秋の予定。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/about.html"
  },
  {
    "topic": "遷宮の創始",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "内宮で初めて式年遷宮が行われたのは、何年ですか？",
    "answer": "690年",
    "wrong": [
      "692年",
      "710年",
      "794年",
      "720年"
    ],
    "explanation": "持統天皇4年（690年）に内宮、同6年（692年）に外宮で初めて行われた。",
    "source": "https://www.isejingu.or.jp/sengu/senguhistory.html"
  },
  {
    "topic": "常若の意味",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "神宮の理想を表し、古い伝統を守りながらいつも新鮮な姿であり続けることを指す言葉は何ですか？",
    "answer": "常若",
    "wrong": [
      "不易流行",
      "温故知新",
      "万世一系",
      "日進月歩"
    ],
    "explanation": "常若は常に若々しくあることを意味する。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/about.html"
  },
  {
    "topic": "神宮の宮社数",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "両正宮・別宮・摂社・末社・所管社を合わせた神宮の宮社の数はいくつですか？",
    "answer": "125社",
    "wrong": [
      "108社",
      "120社",
      "135社",
      "150社"
    ],
    "explanation": "正宮2、別宮14、摂社43、末社24、所管社42の合計。",
    "source": "https://www.isejingu.or.jp/about/index.html"
  },
  {
    "topic": "神宮の別宮数",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "両正宮に次ぐ位置づけのお宮は、内宮と外宮を合わせて何所ありますか？",
    "answer": "14所",
    "wrong": [
      "10所",
      "12所",
      "16所",
      "24所"
    ],
    "explanation": "別宮は内宮・外宮合わせて14所。",
    "source": "https://www.isejingu.or.jp/about/index.html"
  },
  {
    "topic": "内宮の御祭神",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "内宮でお祀りする御祭神はどなたですか？",
    "answer": "天照大御神",
    "wrong": [
      "豊受大御神",
      "月読尊",
      "伊弉諾尊",
      "大山祇神"
    ],
    "explanation": "内宮の御祭神は天照大御神。",
    "source": "https://www.isejingu.or.jp/about/index.html"
  },
  {
    "topic": "外宮の御祭神",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "外宮でお祀りする御祭神はどなたですか？",
    "answer": "豊受大御神",
    "wrong": [
      "天照大御神",
      "月読尊",
      "伊弉諾尊",
      "大山祇神"
    ],
    "explanation": "外宮の御祭神は豊受大御神で、天照大御神の御饌都神。",
    "source": "https://www.isejingu.or.jp/about/index.html"
  },
  {
    "topic": "社殿の建築様式",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "神宮の正宮の社殿に伝えられている日本古来の建築様式はどれですか？",
    "answer": "神明造",
    "wrong": [
      "大社造",
      "流造",
      "春日造",
      "住吉造"
    ],
    "explanation": "神宮の社殿は神明造。",
    "source": "https://www.isejingu.or.jp/about/index.html"
  },
  {
    "topic": "神宮大麻の祀り方",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "扉が三つある神棚で、神宮大麻はどの位置にお祀りしますか？",
    "answer": "中央",
    "wrong": [
      "向かって右",
      "向かって左",
      "神棚の下段",
      "神棚の外側"
    ],
    "explanation": "中央に神宮大麻、向かって右に氏神、左にその他の崇敬神社のお神札を祀る。",
    "source": "https://www.isejingu.or.jp/about/jingutaima/ofuda_howto.html"
  },
  {
    "topic": "神宮大麻の頒布経路",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "神宮大麻と神宮暦が全国の家庭へ頒布される際の主な経路はどれですか？",
    "answer": "神社本庁・各都道府県の神社庁を通じて",
    "wrong": [
      "各都道府県の教育委員会を通じて",
      "全国の寺院を通じて",
      "各市町村の役場を通じて",
      "宮内庁の地方事務所を通じて"
    ],
    "explanation": "神社本庁、各都道府県の神社庁を経て全国の崇敬者へ頒布する。",
    "source": "https://www.isejingu.or.jp/topics/lkteqit0.html"
  },
  {
    "topic": "宇治橋の架け替え",
    "category": "basic",
    "type": "神宮の基礎知識",
    "question": "現在の慣例では、宇治橋は式年遷宮の中心となる年の何年前に架け替えられますか？",
    "answer": "4年前",
    "wrong": [
      "1年前",
      "2年前",
      "3年前",
      "5年前"
    ],
    "explanation": "現在は遷宮の4年前に架け替える慣例が続く。",
    "source": "https://www.isejingu.or.jp/sengu/the63rd/about.html"
  }
];

// 神宮の職階・祭主：基礎学習用。2026-12-13確認。
// 宮掌の読み：東京都神社庁「ぐじょう」、百科事典「くじょう」。
// https://kotobank.jp/word/%E7%A5%9E%E5%AE%AE-81520
// 氏名問題の誤答には、現任・前任以外の歴代祭主名ではなく表記違いを使用。
window.SHOKUKAI = [
  {
    "topic": "職階：祭主",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、大宮司の一つ上はどれですか？",
    "answer": "祭主",
    "wrong": [
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "祭主（さいしゅ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：祭主",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から1番目の職名はどれですか？",
    "answer": "祭主",
    "wrong": [
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "祭主（さいしゅ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：大宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、少宮司の一つ上はどれですか？",
    "answer": "大宮司",
    "wrong": [
      "祭主",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "大宮司（だいぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：大宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から2番目の職名はどれですか？",
    "answer": "大宮司",
    "wrong": [
      "祭主",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "大宮司（だいぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：大宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、祭主の一つ下はどれですか？",
    "answer": "大宮司",
    "wrong": [
      "祭主",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "大宮司（だいぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：少宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、禰宜の一つ上はどれですか？",
    "answer": "少宮司",
    "wrong": [
      "祭主",
      "大宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "少宮司（しょうぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：少宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から3番目の職名はどれですか？",
    "answer": "少宮司",
    "wrong": [
      "祭主",
      "大宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "少宮司（しょうぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：少宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、大宮司の一つ下はどれですか？",
    "answer": "少宮司",
    "wrong": [
      "祭主",
      "大宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "少宮司（しょうぐうじ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、権禰宜の一つ上はどれですか？",
    "answer": "禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "禰宜（ねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から4番目の職名はどれですか？",
    "answer": "禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "禰宜（ねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、少宮司の一つ下はどれですか？",
    "answer": "禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "禰宜（ねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：権禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、宮掌の一つ上はどれですか？",
    "answer": "権禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "宮掌"
    ],
    "explanation": "権禰宜（ごんねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：権禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から5番目の職名はどれですか？",
    "answer": "権禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "宮掌"
    ],
    "explanation": "権禰宜（ごんねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：権禰宜",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、禰宜の一つ下はどれですか？",
    "answer": "権禰宜",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "宮掌"
    ],
    "explanation": "権禰宜（ごんねぎ）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：宮掌",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の6職のうち、最も下位の職名はどれですか？",
    "answer": "宮掌",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜"
    ],
    "explanation": "宮掌（ぐじょう／くじょう）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：宮掌",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の序列",
    "question": "神宮の祭祀を司る6職のうち、上から6番目の職名はどれですか？",
    "answer": "宮掌",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜"
    ],
    "explanation": "宮掌（ぐじょう／くじょう）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：宮掌",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の上下関係",
    "question": "神宮の職階で、権禰宜の一つ下はどれですか？",
    "answer": "宮掌",
    "wrong": [
      "祭主",
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜"
    ],
    "explanation": "宮掌（ぐじょう／くじょう）。神宮の職階は上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：祭主",
    "category": "shokukai",
    "group": "rank",
    "type": "職階の並べ替え",
    "question": "神宮の6職の職階を上位から正しく並べたものはどれですか？",
    "answer": "祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌",
    "wrong": [
      "大宮司 → 祭主 → 少宮司 → 禰宜 → 権禰宜 → 宮掌",
      "祭主 → 大宮司 → 禰宜 → 少宮司 → 権禰宜 → 宮掌",
      "祭主 → 大宮司 → 少宮司 → 禰宜 → 宮掌 → 権禰宜",
      "祭主 → 少宮司 → 大宮司 → 禰宜 → 権禰宜 → 宮掌"
    ],
    "explanation": "上位から 祭主 → 大宮司 → 少宮司 → 禰宜 → 権禰宜 → 宮掌 の順です。",
    "source": "https://mamechishiki.tokyo/?p=776"
  },
  {
    "topic": "職階：祭主",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "天皇陛下に代わって神宮の祭祀に奉仕する職はどれですか？",
    "answer": "祭主",
    "wrong": [
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "祭主（さいしゅ）：天皇陛下に代わり、神宮の祭祀に奉仕する職。",
    "source": "https://isejingumagatamakai.or.jp/isejingu/"
  },
  {
    "topic": "職階：祭主",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "天皇陛下の御代理として神宮の祭典に奉仕する職名はどれですか？",
    "answer": "祭主",
    "wrong": [
      "大宮司",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "祭主（さいしゅ）：天皇陛下に代わり、神宮の祭祀に奉仕する職。",
    "source": "https://isejingumagatamakai.or.jp/isejingu/"
  },
  {
    "topic": "職階：大宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "神宮を代表し、祭祀や運営を統括する職はどれですか？",
    "answer": "大宮司",
    "wrong": [
      "祭主",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "大宮司（だいぐうじ）：神宮を代表し、祭祀や運営を統括する職。",
    "source": "https://kotobank.jp/word/%E5%A4%A7%E5%AE%AE%E5%8F%B8-91022"
  },
  {
    "topic": "職階：大宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "神宮司庁の事務を統括し、神宮を代表する職名はどれですか？",
    "answer": "大宮司",
    "wrong": [
      "祭主",
      "少宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "大宮司（だいぐうじ）：神宮を代表し、祭祀や運営を統括する職。",
    "source": "https://kotobank.jp/word/%E5%A4%A7%E5%AE%AE%E5%8F%B8-91022"
  },
  {
    "topic": "職階：少宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "神宮で大宮司を補佐する職はどれですか？",
    "answer": "少宮司",
    "wrong": [
      "祭主",
      "大宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "少宮司（しょうぐうじ）：大宮司を補佐する職。",
    "source": "https://kotobank.jp/word/%E5%B0%91%E5%AE%AE%E5%8F%B8-531214"
  },
  {
    "topic": "職階：少宮司",
    "category": "shokukai",
    "group": "rank",
    "type": "職務の基礎知識",
    "question": "大宮司の次の職階にあり、その職務を補佐する職名はどれですか？",
    "answer": "少宮司",
    "wrong": [
      "祭主",
      "大宮司",
      "禰宜",
      "権禰宜",
      "宮掌"
    ],
    "explanation": "少宮司（しょうぐうじ）：大宮司を補佐する職。",
    "source": "https://kotobank.jp/word/%E5%B0%91%E5%AE%AE%E5%8F%B8-531214"
  },
  {
    "topic": "祭主：現任",
    "category": "shokukai",
    "group": "current",
    "type": "祭主の氏名",
    "question": "現任の神宮祭主の氏名として正しいものはどれですか？（2026年12月現在）",
    "answer": "黒田清子",
    "wrong": [
      "池田厚子",
      "黒田静子",
      "黒田晴子",
      "池田敦子",
      "池田篤子"
    ],
    "explanation": "黒田清子（くろだ さやこ）様。2017年（平成29年）に神宮祭主に就任。",
    "source": "https://iseshima.keizai.biz/headline/2860/"
  },
  {
    "topic": "祭主：現任",
    "category": "shokukai",
    "group": "current",
    "type": "祭主の基礎知識",
    "question": "上皇陛下の第一皇女で、2017年に神宮祭主に就任された方はどなたですか？",
    "answer": "黒田清子",
    "wrong": [
      "池田厚子",
      "黒田静子",
      "黒田晴子",
      "池田敦子",
      "池田篤子"
    ],
    "explanation": "黒田清子（くろだ さやこ）様。2017年（平成29年）に神宮祭主に就任。",
    "source": "https://www.kunaicho.go.jp/learn/about/kosei/motokozoku.html"
  },
  {
    "topic": "祭主：現任",
    "category": "shokukai",
    "group": "current",
    "type": "祭主の基礎知識",
    "question": "黒田清子様は、どなたの皇女ですか？",
    "answer": "上皇陛下",
    "wrong": [
      "昭和天皇",
      "大正天皇",
      "明治天皇",
      "現在の天皇陛下"
    ],
    "explanation": "黒田清子（くろだ さやこ）様は上皇陛下の第一皇女。",
    "source": "https://www.kunaicho.go.jp/learn/about/kosei/motokozoku.html"
  },
  {
    "topic": "祭主：前任",
    "category": "shokukai",
    "group": "previous",
    "type": "祭主の氏名",
    "question": "前任の神宮祭主の氏名として正しいものはどれですか？",
    "answer": "池田厚子",
    "wrong": [
      "黒田清子",
      "黒田静子",
      "黒田晴子",
      "池田敦子",
      "池田篤子"
    ],
    "explanation": "池田厚子（いけだ あつこ）様。黒田清子様の前任の神宮祭主。",
    "source": "https://iseshima.keizai.biz/headline/2860/"
  },
  {
    "topic": "祭主：前任",
    "category": "shokukai",
    "group": "previous",
    "type": "祭主の基礎知識",
    "question": "昭和天皇の第四皇女で、現任の神宮祭主の前任を務めた方はどなたですか？",
    "answer": "池田厚子",
    "wrong": [
      "黒田清子",
      "黒田静子",
      "黒田晴子",
      "池田敦子",
      "池田篤子"
    ],
    "explanation": "池田厚子（いけだ あつこ）様。黒田清子様の前任の神宮祭主。",
    "source": "https://www.kunaicho.go.jp/learn/about/kosei/motokozoku.html"
  },
  {
    "topic": "祭主：前任",
    "category": "shokukai",
    "group": "previous",
    "type": "祭主の基礎知識",
    "question": "池田厚子様は、どなたの皇女ですか？",
    "answer": "昭和天皇",
    "wrong": [
      "上皇陛下",
      "大正天皇",
      "明治天皇",
      "現在の天皇陛下"
    ],
    "explanation": "池田厚子（いけだ あつこ）様は昭和天皇の第四皇女。",
    "source": "https://www.kunaicho.go.jp/learn/about/kosei/motokozoku.html"
  },
  {
    "topic": "祭主：現任",
    "category": "shokukai",
    "group": "current",
    "type": "祭主の就任年",
    "question": "黒田清子様が神宮祭主に就任されたのは何年ですか？",
    "answer": "2017年（平成29年）",
    "wrong": [
      "2013年（平成25年）",
      "2015年（平成27年）",
      "2018年（平成30年）",
      "2019年（令和元年）"
    ],
    "explanation": "黒田清子（くろだ さやこ）様は2017年（平成29年）6月19日付で神宮祭主に就任されました。",
    "source": "https://iseshima.keizai.biz/headline/2860/"
  }
];
