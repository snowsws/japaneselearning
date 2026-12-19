// Complete Gojuon dataset: Seion (46), Dakuon/Handakuon (25), Yoon (33)
// Tailored for Cantonese/Traditional Chinese beginners with Japan travel vocabulary

export const SEION_ROWS = [
  {
    id: 'a',
    label: 'あ行',
    items: [
      { id: 'a', h: 'あ', k: 'ア', r: 'a', mnemonicH: '似「安」字草書，安心嘅「啊(a)」', mnemonicK: '似「阿」字左邊耳仔旁', strokesH: '3 畫（橫→豎彎→繞圈）', strokesK: '2 畫（橫折→撇）', word: { jp: 'あさごはん', romaji: 'asagohan', meaning: '早餐（酒店食早餐常用）' } },
      { id: 'i', h: 'い', k: 'イ', r: 'i', mnemonicH: '似「以」字兩邊，一長一短', mnemonicK: '似單人旁「亻」，一個人企喺度(i)', strokesH: '2 畫（左勾→右點）', strokesK: '2 畫（撇→豎）', word: { jp: 'いくら', romaji: 'ikura', meaning: '幾多錢？（購物必問）' } },
      { id: 'u', h: 'う', k: 'ウ', r: 'u', mnemonicH: '似「宇」字上面寶蓋頭加彎勾', mnemonicK: '似「宇」字個蓋，方方正正', strokesH: '2 畫（點→大彎）', strokesK: '3 畫（豎→豎→橫撇）', word: { jp: 'うどん', romaji: 'udon', meaning: '烏冬麵' } },
      { id: 'e', h: 'え', k: 'エ', r: 'e', mnemonicH: '似「衣」字草書，一件衫(e)', mnemonicK: '似「工」字，工程師嘅工', strokesH: '2 畫（點→一筆之字形）', strokesK: '3 畫（橫→豎→橫）', word: { jp: 'えき', romaji: 'eki', meaning: '車站（JR/地鐵站）' } },
      { id: 'o', h: 'お', k: 'オ', r: 'o', mnemonicH: '似「於」字草書，有個圓圈加一點', mnemonicK: '似「才」字，好有才華(o)', strokesH: '3 畫（橫→豎繞圈→點）', strokesK: '3 畫（橫→豎勾→撇）', word: { jp: 'おみず', romaji: 'omizu', meaning: '水（餐廳叫水）' } }
    ]
  },
  {
    id: 'ka',
    label: 'か行',
    items: [
      { id: 'ka', h: 'か', k: 'カ', r: 'ka', mnemonicH: '似「加」字，右邊加一點', mnemonicK: '直接係「力」字，用力卡住(ka)', strokesH: '3 畫（橫折勾→撇→點）', strokesK: '2 畫（橫折勾→撇）', word: { jp: 'カード', romaji: 'kaado', meaning: '信用卡 / 交通卡' } },
      { id: 'ki', h: 'き', k: 'キ', r: 'ki', mnemonicH: '似一條鎖匙 (key)', mnemonicK: '似鎖匙嘅齒，兩橫一斜豎', strokesH: '4 畫（兩橫→斜豎→底部彎）', strokesK: '3 畫（橫→橫→斜豎）', word: { jp: 'きっぷ', romaji: 'kippu', meaning: '車票 / 門票' } },
      { id: 'ku', h: 'く', k: 'ク', r: 'ku', mnemonicH: '似大過/細過符號「<」，雀仔個嘴(ku)', mnemonicK: '似「久」字上面一半', strokesH: '1 畫（一筆折角）', strokesK: '2 畫（撇→橫撇）', word: { jp: 'くうこう', romaji: 'kuukou', meaning: '機場' } },
      { id: 'ke', h: 'け', k: 'ケ', r: 'ke', mnemonicH: '似「計」字草書', mnemonicK: '似竹字頭一半「ケ」', strokesH: '3 畫（左豎彎→橫→豎撇）', strokesK: '3 畫（撇→橫→撇）', word: { jp: 'ケーキ', romaji: 'keeki', meaning: '蛋糕（Cafe 必認）' } },
      { id: 'ko', h: 'こ', k: 'コ', r: 'ko', mnemonicH: '似兩條平行彎線，開口嘅「口(ko)」', mnemonicK: '似一個向左開嘅方括號「]」', strokesH: '2 畫（上橫勾→下彎橫）', strokesK: '2 畫（橫折→底橫）', word: { jp: 'コーヒー', romaji: 'koohii', meaning: '咖啡' } }
    ]
  },
  {
    id: 'sa',
    label: 'さ行',
    items: [
      { id: 'sa', h: 'さ', k: 'サ', r: 'sa', mnemonicH: '似「き」少咗一橫，微笑緊嘅臉', mnemonicK: '似草字頭「艹」', strokesH: '3 畫（橫→斜豎→底彎）', strokesK: '3 畫（橫→短豎→長豎撇）', word: { jp: 'さしみ', romaji: 'sashimi', meaning: '刺身' } },
      { id: 'shi', h: 'し', k: 'シ', r: 'shi', mnemonicH: '似一條魚鉤或「U」字左半，吸管(shi)', mnemonicK: '三點水向下笑臉（注意同ツ分別）', strokesH: '1 畫（豎下彎上挑）', strokesK: '3 畫（兩點橫排→由下往上挑）', word: { jp: 'しんかんせん', romaji: 'shinkansen', meaning: '新幹線' } },
      { id: 'su', h: 'す', k: 'ス', r: 'su', mnemonicH: '似「寸」字，中間打個圈', mnemonicK: '似「須」字右邊，一個人跑步(su)', strokesH: '2 畫（橫→豎打圈向下）', strokesK: '2 畫（橫撇→點）', word: { jp: 'すし', romaji: 'sushi', meaning: '壽司' } },
      { id: 'se', h: 'せ', k: 'セ', r: 'se', mnemonicH: '似「世」字少咗一豎', mnemonicK: '同樣來自「世」字簡化', strokesH: '3 畫（橫→右豎勾→左豎折）', strokesK: '2 畫（橫折→豎折）', word: { jp: 'セール', romaji: 'seeru', meaning: '大減價 Sale（藥妝百貨必睇）' } },
      { id: 'so', h: 'そ', k: 'ソ', r: 'so', mnemonicH: '似「曾」字草書，Z 字加 C 字', mnemonicK: '兩點一撇，似「曾」字頂部', strokesH: '1 畫（一筆連寫 Z + C）', strokesK: '2 畫（點→長撇）', word: { jp: 'そば', romaji: 'soba', meaning: '蕎麥麵' } }
    ]
  },
  {
    id: 'ta',
    label: 'た行',
    items: [
      { id: 'ta', h: 'た', k: 'タ', r: 'ta', mnemonicH: '似英文「ta」兩個字母合體！', mnemonicK: '似「夕」字，黃昏(ta)', strokesH: '4 畫（橫→撇→右邊似こ）', strokesK: '3 畫（撇→橫撇→點）', word: { jp: 'タクシー', romaji: 'takushii', meaning: '的士 Taxi' } },
      { id: 'chi', h: 'ち', k: 'チ', r: 'chi', mnemonicH: '似數字「5」或者「知」字', mnemonicK: '似「千」字，一千蚊(chi)', strokesH: '2 畫（橫→豎繞大彎）', strokesK: '3 畫（短撇→橫→豎撇）', word: { jp: 'ちかてつ', romaji: 'chikatetsu', meaning: '地下鐵' } },
      { id: 'tsu', h: 'つ', k: 'ツ', r: 'tsu', mnemonicH: '似海嘯個浪(tsunami)捲過嚟', mnemonicK: '兩點豎排由上往下撇（笑臉向上）', strokesH: '1 畫（一個大弧形）', strokesK: '3 畫（點→點→由上往下撇）', word: { jp: 'つぎ', romaji: 'tsugi', meaning: '下一個（報站：次は...）' } },
      { id: 'te', h: 'て', k: 'テ', r: 'te', mnemonicH: '似「天」字草書，一隻手(te)', mnemonicK: '似「天」字上半部，兩橫一撇', strokesH: '1 畫（橫折大彎）', strokesK: '3 畫（短橫→長橫→豎撇）', word: { jp: 'てんぷら', romaji: 'tenpura', meaning: '天婦羅' } },
      { id: 'to', h: 'と', k: 'ト', r: 'to', mnemonicH: '似一隻腳趾(toe)插住支刺', mnemonicK: '似「卜」字，蘿蔔(to)', strokesH: '2 畫（斜豎→大彎）', strokesK: '2 畫（豎→點）', word: { jp: 'トイレ', romaji: 'toire', meaning: '洗手間 Toilet' } }
    ]
  },
  {
    id: 'na',
    label: 'な行',
    items: [
      { id: 'na', h: 'な', k: 'ナ', r: 'na', mnemonicH: '似「奈」字草書，左上似十、右下打結', mnemonicK: '似「十」字加彎撇，奈何(na)', strokesH: '4 畫（橫→撇→點→打結）', strokesK: '2 畫（橫→豎撇）', word: { jp: 'なまビール', romaji: 'nama biiru', meaning: '生啤酒（居酒屋必叫）' } },
      { id: 'ni', h: 'に', k: 'ニ', r: 'ni', mnemonicH: '似「仁」字，左一豎右邊似こ', mnemonicK: '直接係漢字「二」(ni = 二！)', strokesH: '3 畫（豎勾→上橫→下彎）', strokesK: '2 畫（短橫→長橫）', word: { jp: 'にく', romaji: 'niku', meaning: '肉（燒肉店必認）' } },
      { id: 'nu', h: 'ぬ', k: 'ヌ', r: 'nu', mnemonicH: '似「奴」字草書，筷子夾麵條(noodles)', mnemonicK: '似「又」字，奴字右邊', strokesH: '2 畫（斜弧→繞大圈再打結）', strokesK: '2 畫（橫撇→長點）', word: { jp: 'ぬの', romaji: 'nuno', meaning: '布 / 織物' } },
      { id: 'ne', h: 'ね', k: 'ネ', r: 'ne', mnemonicH: '左一豎右邊打結，似貓尾(neko)', mnemonicK: '似示字旁「礻」', strokesH: '2 畫（豎→Z字繞圈打結）', strokesK: '4 畫（點→橫撇→豎→點）', word: { jp: 'ねだん', romaji: 'nedan', meaning: '價錢' } },
      { id: 'no', h: 'の', k: 'ノ', r: 'no', mnemonicH: '似禁止標誌「No」或飯糰捲', mnemonicK: '一筆斜撇「ノ」，簡單俐落', strokesH: '1 畫（由中上向左下繞大圈）', strokesK: '1 畫（一筆撇）', word: { jp: 'のみもの', romaji: 'nomimono', meaning: '飲品（餐牌常見）' } }
    ]
  },
  {
    id: 'ha',
    label: 'は行',
    items: [
      { id: 'ha', h: 'は', k: 'ハ', r: 'ha', mnemonicH: '左一豎右邊打結，似「波」字草書', mnemonicK: '似漢字「八」，哈哈大笑(ha)', strokesH: '3 畫（豎勾→橫→豎打結）', strokesK: '2 畫（左撇→右捺）', word: { jp: 'はし', romaji: 'hashi', meaning: '筷子 / 橋' } },
      { id: 'hi', h: 'ひ', k: 'ヒ', r: 'hi', mnemonicH: '似笑到咧嘴「嘻嘻(hi)」個嘴型', mnemonicK: '似「比」字右邊，匕首', strokesH: '1 畫（橫彎向下再上彎）', strokesK: '2 畫（橫→豎折）', word: { jp: 'ひこうき', romaji: 'hikouki', meaning: '飛機' } },
      { id: 'fu', h: 'ふ', k: 'フ', r: 'fu', mnemonicH: '似富士山(Fuji)山形！', mnemonicK: '似「不」字右上角，一橫一撇', strokesH: '4 畫（點→中勾→左點→右點）', strokesK: '1 畫（橫撇）', word: { jp: 'ふじさん', romaji: 'fujisan', meaning: '富士山' } },
      { id: 'he', h: 'へ', k: 'ヘ', r: 'he', mnemonicH: '平片假名幾乎一樣，似一座小山丘', mnemonicK: '同平假名一樣，折角更尖銳', strokesH: '1 畫（短上斜→長下斜）', strokesK: '1 畫（短上斜→長下斜）', word: { jp: 'へや', romaji: 'heya', meaning: '房間（酒店房）' } },
      { id: 'ho', h: 'ほ', k: 'ホ', r: 'ho', mnemonicH: '似「は」多咗一橫（戴咗頂帽）', mnemonicK: '似「保」字右下「木」', strokesH: '4 畫（豎勾→兩橫→豎打結）', strokesK: '4 畫（橫→豎勾→左點→右點）', word: { jp: 'ホテル', romaji: 'hoteru', meaning: '酒店 Hotel' } }
    ]
  },
  {
    id: 'ma',
    label: 'ま行',
    items: [
      { id: 'ma', h: 'ま', k: 'マ', r: 'ma', mnemonicH: '似「末」字草書，兩橫加一豎打結', mnemonicK: '似「末」字簡化，橫折加一點', strokesH: '3 畫（兩橫→豎打結）', strokesK: '2 畫（橫撇→點）', word: { jp: 'まっすぐ', romaji: 'massugu', meaning: '直行（問路必聽）' } },
      { id: 'mi', h: 'み', k: 'ミ', r: 'mi', mnemonicH: '似數字「21」，21歲嘅我(me)', mnemonicK: '似漢字「三」，三條斜線', strokesH: '2 畫（橫折繞圈→斜撇）', strokesK: '3 畫（三條向下斜短橫）', word: { jp: 'みぎ', romaji: 'migi', meaning: '右邊（問路必聽）' } },
      { id: 'mu', h: 'む', k: 'ム', r: 'mu', mnemonicH: '似一隻牛個頭，牛叫「哞(mu)」', mnemonicK: '似一個三角形「ム」', strokesH: '3 畫（橫→豎打圈向右勾→點）', strokesK: '2 畫（撇折→點）', word: { jp: 'むりょう', romaji: 'muryou', meaning: '免費（無料 Wi-Fi / 入場）' } },
      { id: 'me', h: 'め', k: 'メ', r: 'me', mnemonicH: '似「女」字草書，一隻眼睛(me)', mnemonicK: '似一個交叉「×」', strokesH: '2 畫（斜弧→大圈唔打結）', strokesK: '2 畫（長撇→短點）', word: { jp: 'メニュー', romaji: 'menyuu', meaning: '餐牌 Menu' } },
      { id: 'mo', h: 'も', k: 'モ', r: 'mo', mnemonicH: '似「毛」字，一豎彎加兩橫', mnemonicK: '同樣來自「毛」字，方正版', strokesH: '3 畫（豎彎勾→兩橫）', strokesK: '3 畫（兩橫→豎折）', word: { jp: 'もういちど', romaji: 'mou ichido', meaning: '再一次（請再講一次）' } }
    ]
  },
  {
    id: 'ya',
    label: 'や行',
    items: [
      { id: 'ya', h: 'や', k: 'ヤ', r: 'ya', mnemonicH: '似「也」字草書', mnemonicK: '似「也」字尖角版', strokesH: '3 畫（橫彎→點→長斜豎）', strokesK: '2 畫（橫撇→長斜豎）', word: { jp: 'やきにく', romaji: 'yakiniku', meaning: '燒肉' } },
      null,
      { id: 'yu', h: 'ゆ', k: 'ユ', r: 'yu', mnemonicH: '似一條游緊水嘅魚，亦係溫泉標誌「ゆ」', mnemonicK: '似「由」字簡化，橫折加底橫', strokesH: '2 畫（豎繞大圈→斜豎）', strokesK: '2 畫（橫折→長底橫）', word: { jp: 'ゆ（おんせん）', romaji: 'yu', meaning: '熱水 / 溫泉浴場標誌' } },
      null,
      { id: 'yo', h: 'よ', k: 'ヨ', r: 'yo', mnemonicH: '似「与」字草書，一個搖搖(yo-yo)', mnemonicK: '似倒轉嘅英文「E」', strokesH: '2 畫（橫→豎打結）', strokesK: '3 畫（橫折→中橫→底橫）', word: { jp: 'よやく', romaji: 'yoyaku', meaning: '預約（餐廳/酒店）' } }
    ]
  },
  {
    id: 'ra',
    label: 'ら行',
    items: [
      { id: 'ra', h: 'ら', k: 'ラ', r: 'ra', mnemonicH: '似數字「5」或者坐喺度嘅兔仔(rabbit)', mnemonicK: '似一橫加「フ」，拉麵碗蓋(ra)', strokesH: '2 畫（點→豎彎）', strokesK: '2 畫（上橫→橫撇）', word: { jp: 'ラーメン', romaji: 'raamen', meaning: '拉麵' } },
      { id: 'ri', h: 'り', k: 'リ', r: 'ri', mnemonicH: '似立刀旁「刂」，兩條河流(river)', mnemonicK: '同平假名幾乎一樣，筆直版「刂」', strokesH: '2 畫（短豎勾→長豎撇）', strokesK: '2 畫（短豎→長豎撇）', word: { jp: 'りょこう', romaji: 'ryokou', meaning: '旅行' } },
      { id: 'ru', h: 'る', k: 'ル', r: 'ru', mnemonicH: '似數字「3」最尾打個圈', mnemonicK: '似「兒」字下面兩隻腳', strokesH: '1 畫（橫折大彎再打結）', strokesK: '2 畫（左撇→右豎折挑）', word: { jp: 'ルームキー', romaji: 'ruumu kii', meaning: '酒店房卡 Room Key' } },
      { id: 're', h: 'れ', k: 'レ', r: 're', mnemonicH: '似「ね」但最尾向右踢出去唔打結', mnemonicK: '似一個剔號「✓」', strokesH: '2 畫（豎→Z字向右挑起）', strokesK: '1 畫（豎挑）', word: { jp: 'レジ', romaji: 'reji', meaning: '收銀處（便利店/藥妝）' } },
      { id: 'ro', h: 'ろ', k: 'ロ', r: 'ro', mnemonicH: '似數字「3」，最尾冇打圈（比る少個圈）', mnemonicK: '直接係「口」字，四方形', strokesH: '1 畫（橫折大彎）', strokesK: '3 畫（豎→橫折→橫）', word: { jp: 'ロッカー', romaji: 'rokkaa', meaning: '儲物櫃 Locker（車站必用）' } }
    ]
  },
  {
    id: 'wa',
    label: 'わ行',
    items: [
      { id: 'wa', h: 'わ', k: 'ワ', r: 'wa', mnemonicH: '似「れ」但右邊向內收圓', mnemonicK: '似「フ」左邊加一短豎', strokesH: '2 畫（豎→Z字大圓弧）', strokesK: '2 畫（短豎→橫撇）', word: { jp: 'わさび', romaji: 'wasabi', meaning: '山葵 Wasabi（唔要山葵：わさびぬき）' } },
      null,
      null,
      null,
      { id: 'wo', h: 'を', k: 'ヲ', r: 'o (wo)', mnemonicH: '多數用作助詞，讀音同「お (o)」', mnemonicK: '似「フ」中間加一橫', strokesH: '3 畫（橫→豎彎→大C形）', strokesK: '3 畫（上橫→中橫→撇）', word: { jp: 'これをください', romaji: 'kore o kudasai', meaning: '我要呢個（購物點餐萬能句！）' } }
    ]
  },
  {
    id: 'n',
    label: 'ん',
    items: [
      { id: 'n', h: 'ん', k: 'ン', r: 'n', mnemonicH: '直接似英文字母「h / n」', mnemonicK: '一點加由下往上挑（似「ソ」但方向唔同）', strokesH: '1 畫（長撇再回折上挑）', strokesK: '2 畫（點→由下往上挑）', word: { jp: 'えん', romaji: 'en', meaning: '日圓（円）' } },
      null,
      null,
      null,
      null
    ]
  }
];

export const DAKUON_ROWS = [
  {
    id: 'ga',
    label: 'が行',
    items: [
      { id: 'ga', h: 'が', k: 'ガ', r: 'ga', mnemonicH: 'か 加兩點濁音（k → g）', mnemonicK: 'カ 加兩點', strokesH: '5 畫', strokesK: '4 畫', word: { jp: 'ガイド', romaji: 'gaido', meaning: '導遊 / 旅遊指南' } },
      { id: 'gi', h: 'ぎ', k: 'ギ', r: 'gi', mnemonicH: 'き 加兩點濁音', mnemonicK: 'キ 加兩點', strokesH: '6 畫', strokesK: '5 畫', word: { jp: 'ぎゅうどん', romaji: 'gyuudon', meaning: '牛肉飯（吉野家/松屋）' } },
      { id: 'gu', h: 'ぐ', k: 'グ', r: 'gu', mnemonicH: 'く 加兩點濁音', mnemonicK: 'ク 加兩點', strokesH: '3 畫', strokesK: '4 畫', word: { jp: 'グルメ', romaji: 'gurume', meaning: '美食 Gourmet' } },
      { id: 'ge', h: 'げ', k: 'ゲ', r: 'ge', mnemonicH: 'け 加兩點濁音', mnemonicK: 'ケ 加兩點', strokesH: '5 畫', strokesK: '5 畫', word: { jp: 'げんきん', romaji: 'genkin', meaning: '現金（現金のみ = 只收現金）' } },
      { id: 'go', h: 'ご', k: 'ゴ', r: 'go', mnemonicH: 'こ 加兩點濁音', mnemonicK: 'コ 加兩點', strokesH: '4 畫', strokesK: '4 畫', word: { jp: 'ごはん', romaji: 'gohan', meaning: '白飯 / 餐點' } }
    ]
  },
  {
    id: 'za',
    label: 'ざ行',
    items: [
      { id: 'za', h: 'ざ', k: 'ザ', r: 'za', mnemonicH: 'さ 加兩點濁音（s → z）', mnemonicK: 'サ 加兩點', strokesH: '5 畫', strokesK: '5 畫', word: { jp: 'ざせき', romaji: 'zaseki', meaning: '座位（指定席/自由席）' } },
      { id: 'ji', h: 'じ', k: 'ジ', r: 'ji', mnemonicH: 'し 加兩點濁音', mnemonicK: 'シ 加兩點', strokesH: '3 畫', strokesK: '5 畫', word: { jp: 'じかん', romaji: 'jikan', meaning: '時間' } },
      { id: 'zu', h: 'ず', k: 'ズ', r: 'zu', mnemonicH: 'す 加兩點濁音', mnemonicK: 'ス 加兩點', strokesH: '4 畫', strokesK: '4 畫', word: { jp: 'ちず', romaji: 'chizu', meaning: '地圖' } },
      { id: 'ze', h: 'ぜ', k: 'ゼ', r: 'ze', mnemonicH: 'せ 加兩點濁音', mnemonicK: 'セ 加兩點', strokesH: '5 畫', strokesK: '4 畫', word: { jp: 'ぜいこみ', romaji: 'zeikomi', meaning: '連稅價（税込）' } },
      { id: 'zo', h: 'ぞ', k: 'ゾ', r: 'zo', mnemonicH: 'そ 加兩點濁音', mnemonicK: 'ソ 加兩點', strokesH: '3 畫', strokesK: '4 畫', word: { jp: 'どうぞ', romaji: 'douzo', meaning: '請（請進 / 請用）' } }
    ]
  },
  {
    id: 'da',
    label: 'だ行',
    items: [
      { id: 'da', h: 'だ', k: 'ダ', r: 'da', mnemonicH: 'た 加兩點濁音（t → d）', mnemonicK: 'タ 加兩點', strokesH: '6 畫', strokesK: '5 畫', word: { jp: 'だいじょうぶ', romaji: 'daijoubu', meaning: '冇問題 / 唔緊要' } },
      { id: 'di', h: 'ぢ', k: 'ヂ', r: 'ji (di)', mnemonicH: 'ち 加兩點，讀音同 じ', mnemonicK: 'チ 加兩點', strokesH: '4 畫', strokesK: '5 畫', word: { jp: 'はなぢ', romaji: 'hanaji', meaning: '流鼻血（較少見字）' } },
      { id: 'du', h: 'づ', k: 'ヅ', r: 'zu (du)', mnemonicH: 'つ 加兩點，讀音同 ず', mnemonicK: 'ツ 加兩點', strokesH: '3 畫', strokesK: '5 畫', word: { jp: 'つづく', romaji: 'tsuzuku', meaning: '繼續' } },
      { id: 'de', h: 'で', k: 'デ', r: 'de', mnemonicH: 'て 加兩點濁音', mnemonicK: 'テ 加兩點', strokesH: '3 畫', strokesK: '5 畫', word: { jp: 'でぐち', romaji: 'deguchi', meaning: '出口（車站必睇！）' } },
      { id: 'do', h: 'ど', k: 'ド', r: 'do', mnemonicH: 'と 加兩點濁音', mnemonicK: 'ト 加兩點', strokesH: '4 畫', strokesK: '4 畫', word: { jp: 'どこ', romaji: 'doko', meaning: '邊度？（問路核心字）' } }
    ]
  },
  {
    id: 'ba',
    label: 'ば行',
    items: [
      { id: 'ba', h: 'ば', k: 'バ', r: 'ba', mnemonicH: 'は 加兩點濁音（h → b）', mnemonicK: 'ハ 加兩點', strokesH: '5 畫', strokesK: '4 畫', word: { jp: 'バス', romaji: 'basu', meaning: '巴士 Bus' } },
      { id: 'bi', h: 'び', k: 'ビ', r: 'bi', mnemonicH: 'ひ 加兩點濁音', mnemonicK: 'ヒ 加兩點', strokesH: '3 畫', strokesK: '4 畫', word: { jp: 'ビール', romaji: 'biiru', meaning: '啤酒 Beer' } },
      { id: 'bu', h: 'ぶ', k: 'ブ', r: 'bu', mnemonicH: 'ふ 加兩點濁音', mnemonicK: 'フ 加兩點', strokesH: '6 畫', strokesK: '3 畫', word: { jp: 'ぶたにく', romaji: 'butaniku', meaning: '豬肉' } },
      { id: 'be', h: 'べ', k: 'ベ', r: 'be', mnemonicH: 'へ 加兩點濁音', mnemonicK: 'ヘ 加兩點', strokesH: '3 畫', strokesK: '3 畫', word: { jp: 'べんとう', romaji: 'bentou', meaning: '便當（車站便當：駅弁）' } },
      { id: 'bo', h: 'ぼ', k: 'ボ', r: 'bo', mnemonicH: 'ほ 加兩點濁音', mnemonicK: 'ホ 加兩點', strokesH: '6 畫', strokesK: '6 畫', word: { jp: 'ボタン', romaji: 'botan', meaning: '按鈕（落車鐘/售票機）' } }
    ]
  },
  {
    id: 'pa',
    label: 'ぱ行',
    items: [
      { id: 'pa', h: 'ぱ', k: 'パ', r: 'pa', mnemonicH: 'は 加圓圈半濁音（h → p）', mnemonicK: 'ハ 加圓圈', strokesH: '4 畫', strokesK: '3 畫', word: { jp: 'パスポート', romaji: 'pasupooto', meaning: '護照 Passport（退稅必備）' } },
      { id: 'pi', h: 'ぴ', k: 'ピ', r: 'pi', mnemonicH: 'ひ 加圓圈半濁音', mnemonicK: 'ヒ 加圓圈', strokesH: '2 畫', strokesK: '3 畫', word: { jp: 'ピザ', romaji: 'piza', meaning: '薄餅 Pizza' } },
      { id: 'pu', h: 'ぷ', k: 'プ', r: 'pu', mnemonicH: 'ふ 加圓圈半濁音', mnemonicK: 'フ 加圓圈', strokesH: '5 畫', strokesK: '2 畫', word: { jp: 'プリン', romaji: 'purin', meaning: '布丁（便利店人氣甜品）' } },
      { id: 'pe', h: 'ぺ', k: 'ペ', r: 'pe', mnemonicH: 'へ 加圓圈半濁音', mnemonicK: 'ヘ 加圓圈', strokesH: '2 畫', strokesK: '2 畫', word: { jp: 'ペイ', romaji: 'pei', meaning: '電子支付 Pay' } },
      { id: 'po', h: 'ぽ', k: 'ポ', r: 'po', mnemonicH: 'ほ 加圓圈半濁音', mnemonicK: 'ホ 加圓圈', strokesH: '5 畫', strokesK: '5 畫', word: { jp: 'ポイント', romaji: 'pointo', meaning: '積分點數' } }
    ]
  }
];

export const YOON_ROWS = [
  { id: 'kya', label: 'きゃ', items: [
    { id: 'kya', h: 'きゃ', k: 'キャ', r: 'kya', mnemonicH: 'き + 細ゃ 連讀成一拍', mnemonicK: 'キ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'キャンセル', romaji: 'kyanseru', meaning: '取消 Cancel' } },
    { id: 'kyu', h: 'きゅ', k: 'キュ', r: 'kyu', mnemonicH: 'き + 細ゅ 連讀', mnemonicK: 'キ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'きゅうこう', romaji: 'kyuukou', meaning: '急行列車' } },
    { id: 'kyo', h: 'きょ', k: 'キョ', r: 'kyo', mnemonicH: 'き + 細ょ 連讀', mnemonicK: 'キ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'きょうと', romaji: 'kyouto', meaning: '京都' } }
  ]},
  { id: 'sha', label: 'しゃ', items: [
    { id: 'sha', h: 'しゃ', k: 'シャ', r: 'sha', mnemonicH: 'し + 細ゃ 連讀', mnemonicK: 'シ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'しゃしん', romaji: 'shashin', meaning: '相片（影相）' } },
    { id: 'shu', h: 'しゅ', k: 'シュ', r: 'shu', mnemonicH: 'し + 細ゅ 連讀', mnemonicK: 'シ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'しゅっぱつ', romaji: 'shuppatsu', meaning: '出發（航班/列車）' } },
    { id: 'sho', h: 'しょ', k: 'ショ', r: 'sho', mnemonicH: 'し + 細ょ 連讀', mnemonicK: 'シ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ショッピング', romaji: 'shoppingu', meaning: '購物 Shopping' } }
  ]},
  { id: 'cha', label: 'ちゃ', items: [
    { id: 'cha', h: 'ちゃ', k: 'チャ', r: 'cha', mnemonicH: 'ち + 細ゃ 連讀', mnemonicK: 'チ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'おちゃ', romaji: 'ocha', meaning: '茶（綠茶）' } },
    { id: 'chu', h: 'ちゅ', k: 'チュ', r: 'chu', mnemonicH: 'ち + 細ゅ 連讀', mnemonicK: 'チ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ちゅうもん', romaji: 'chuumon', meaning: '點餐 / 落單' } },
    { id: 'cho', h: 'ちょ', k: 'チョ', r: 'cho', mnemonicH: 'ち + 細ょ 連讀', mnemonicK: 'チ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ちょっとまって', romaji: 'chotto matte', meaning: '請等一等' } }
  ]},
  { id: 'nya', label: 'にゃ', items: [
    { id: 'nya', h: 'にゃ', k: 'ニャ', r: 'nya', mnemonicH: 'に + 細ゃ 連讀', mnemonicK: 'ニ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'にゃんこ', romaji: 'nyanko', meaning: '貓咪' } },
    { id: 'nyu', h: 'にゅ', k: 'ニュ', r: 'nyu', mnemonicH: 'に + 細ゅ 連讀', mnemonicK: 'ニ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'にゅうじょう', romaji: 'nyuujou', meaning: '入場' } },
    { id: 'nyo', h: 'にょ', k: 'ニョ', r: 'nyo', mnemonicH: 'に + 細ょ 連讀', mnemonicK: 'ニ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'にょうぼう', romaji: 'nyoubou', meaning: '太太（古風詞）' } }
  ]},
  { id: 'hya', label: 'ひゃ', items: [
    { id: 'hya', h: 'ひゃ', k: 'ヒャ', r: 'hya', mnemonicH: 'ひ + 細ゃ 連讀', mnemonicK: 'ヒ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ひゃくえん', romaji: 'hyakuen', meaning: '100 日圓（百圓店）' } },
    { id: 'hyu', h: 'ひゅ', k: 'ヒュ', r: 'hyu', mnemonicH: 'ひ + 細ゅ 連讀', mnemonicK: 'ヒ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ひゅうが', romaji: 'hyuuga', meaning: '日向（宮崎地名）' } },
    { id: 'hyo', h: 'ひょ', k: 'ヒョ', r: 'hyo', mnemonicH: 'ひ + 細ょ 連讀', mnemonicK: 'ヒ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ひょうご', romaji: 'hyougo', meaning: '兵庫縣（神戶）' } }
  ]},
  { id: 'mya', label: 'みゃ', items: [
    { id: 'mya', h: 'みゃ', k: 'ミャ', r: 'mya', mnemonicH: 'み + 細ゃ 連讀', mnemonicK: 'ミ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'みゃく', romaji: 'myaku', meaning: '脈搏 / 路線' } },
    { id: 'myu', h: 'みゅ', k: 'ミュ', r: 'myu', mnemonicH: 'み + 細ゅ 連讀', mnemonicK: 'ミ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ミュージアム', romaji: 'myuujiamu', meaning: '博物館 Museum' } },
    { id: 'myo', h: 'みょ', k: 'ミョ', r: 'myo', mnemonicH: 'み + 細ょ 連讀', mnemonicK: 'ミ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'みょうじ', romaji: 'myouji', meaning: '姓氏（填表用）' } }
  ]},
  { id: 'rya', label: 'りゃ', items: [
    { id: 'rya', h: 'りゃ', k: 'リャ', r: 'rya', mnemonicH: 'り + 細ゃ 連讀', mnemonicK: 'リ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'りゃく', romaji: 'ryaku', meaning: '簡稱' } },
    { id: 'ryu', h: 'りゅ', k: 'リュ', r: 'ryu', mnemonicH: 'り + 細ゅ 連讀', mnemonicK: 'リ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'リュック', romaji: 'ryukku', meaning: '背囊' } },
    { id: 'ryo', h: 'りょ', k: 'リョ', r: 'ryo', mnemonicH: 'り + 細ょ 連讀', mnemonicK: 'リ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'りょかん', romaji: 'ryokan', meaning: '日式溫泉旅館' } }
  ]},
  { id: 'gya', label: 'ぎゃ', items: [
    { id: 'gya', h: 'ぎゃ', k: 'ギャ', r: 'gya', mnemonicH: 'ぎ + 細ゃ 連讀', mnemonicK: 'ギ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ギャラリー', romaji: 'gyararii', meaning: '畫廊 Gallery' } },
    { id: 'gyu', h: 'ぎゅ', k: 'ギュ', r: 'gyu', mnemonicH: 'ぎ + 細ゅ 連讀', mnemonicK: 'ギ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ぎゅうにゅう', romaji: 'gyuunyuu', meaning: '牛奶' } },
    { id: 'gyo', h: 'ぎょ', k: 'ギョ', r: 'gyo', mnemonicH: 'ぎ + 細ょ 連讀', mnemonicK: 'ギ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ぎょうざ', romaji: 'gyouza', meaning: '煎餃子' } }
  ]},
  { id: 'ja', label: 'じゃ', items: [
    { id: 'ja', h: 'じゃ', k: 'ジャ', r: 'ja', mnemonicH: 'じ + 細ゃ 連讀', mnemonicK: 'ジ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'じゃがいも', romaji: 'jagaimo', meaning: '薯仔（北海道必食）' } },
    { id: 'ju', h: 'じゅ', k: 'ジュ', r: 'ju', mnemonicH: 'じ + 細ゅ 連讀', mnemonicK: 'ジ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ジュース', romaji: 'juusu', meaning: '果汁 Juice' } },
    { id: 'jo', h: 'じょ', k: 'ジョ', r: 'jo', mnemonicH: 'じ + 細ょ 連讀', mnemonicK: 'ジ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'じょうしゃけん', romaji: 'joushaken', meaning: '乘車券' } }
  ]},
  { id: 'bya', label: 'びゃ', items: [
    { id: 'bya', h: 'びゃ', k: 'ビャ', r: 'bya', mnemonicH: 'び + 細ゃ 連讀', mnemonicK: 'ビ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'さんびゃく', romaji: 'sanbyaku', meaning: '300（價錢常用）' } },
    { id: 'byu', h: 'びゅ', k: 'ビュ', r: 'byu', mnemonicH: 'び + 細ゅ 連讀', mnemonicK: 'ビ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ビュッフェ', romaji: 'byuffe', meaning: '自助餐 Buffet' } },
    { id: 'byo', h: 'びょ', k: 'ビョ', r: 'byo', mnemonicH: 'び + 細ょ 連讀', mnemonicK: 'ビ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'びょういん', romaji: 'byouin', meaning: '醫院（緊急用）' } }
  ]},
  { id: 'pya', label: 'ぴゃ', items: [
    { id: 'pya', h: 'ぴゃ', k: 'ピャ', r: 'pya', mnemonicH: 'ぴ + 細ゃ 連讀', mnemonicK: 'ピ + ャ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'ろっぴゃく', romaji: 'roppyaku', meaning: '600（價錢常用）' } },
    { id: 'pyu', h: 'ぴゅ', k: 'ピュ', r: 'pyu', mnemonicH: 'ぴ + 細ゅ 連讀', mnemonicK: 'ピ + ュ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'コンピューター', romaji: 'konpyuutaa', meaning: '電腦' } },
    { id: 'pyo', h: 'ぴょ', k: 'ピョ', r: 'pyo', mnemonicH: 'ぴ + 細ょ 連讀', mnemonicK: 'ピ + ョ', strokesH: '組合音', strokesK: '組合音', word: { jp: 'はっぴょう', romaji: 'happyou', meaning: '發表 / 公佈' } }
  ]}
];

export const ALL_SEION = SEION_ROWS.flatMap((row) => row.items.filter(Boolean));
export const ALL_DAKUON = DAKUON_ROWS.flatMap((row) => row.items.filter(Boolean));
export const ALL_YOON = YOON_ROWS.flatMap((row) => row.items.filter(Boolean));
export const ALL_KANA = [...ALL_SEION, ...ALL_DAKUON, ...ALL_YOON];
