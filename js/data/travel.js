// Japan Travel Practical Scenarios & Street Katakana Signage Trainer

export const TRAVEL_CATEGORIES = [
  { id: 'all', label: '全部', icon: '🗺️' },
  { id: 'food', label: '餐廳點餐', icon: '🍜' },
  { id: 'transit', label: '機場交通', icon: '🚃' },
  { id: 'shopping', label: '購物退稅', icon: '🛍️' },
  { id: 'hotel', label: '酒店入住', icon: '🏨' },
  { id: 'help', label: '問路求助', icon: '🆘' },
  { id: 'favorites', label: '已收藏', icon: '⭐' }
];

export const TRAVEL_PHRASES = [
  // 餐廳點餐
  {
    id: 'food-1',
    cat: 'food',
    yue: '請問兩位（入餐廳講人數）',
    jp: '二人です。',
    kana: 'ふたり です。',
    romaji: 'Futari desu.',
    tip: '一人 = ひとり (hitori)、二人 = ふたり (futari)、三人 = さんにん (sannin)、四人 = よにん (yonin)。'
  },
  {
    id: 'food-2',
    cat: 'food',
    yue: '唔該，我要呢個（指住餐牌萬能句）',
    jp: 'すみません、これをください。',
    kana: 'すみません、これを ください。',
    romaji: 'Sumimasen, kore o kudasai.',
    tip: '去餐廳同買嘢都用得著，配埋手指指住圖片就得！'
  },
  {
    id: 'food-3',
    cat: 'food',
    yue: '唔該，有冇英文或中文餐牌？',
    jp: '英語か中国語のメニューはありますか？',
    kana: 'えいご か ちゅうごくご の メニュー は ありますか？',
    romaji: 'Eigo ka Chuugokugo no menyuu wa arimasu ka?',
    tip: '好多旅遊區餐廳都會有圖片版外語餐牌。'
  },
  {
    id: 'food-4',
    cat: 'food',
    yue: '請問有咩推介？',
    jp: 'おすすめは何ですか？',
    kana: 'おすすめ は なん ですか？',
    romaji: 'Osusume wa nan desu ka?',
    tip: '「おすすめ」喺日本餐牌同便利店成日見到，即係「人氣推介」。'
  },
  {
    id: 'food-5',
    cat: 'food',
    yue: '唔該，唔要山葵（Wasabi） / 唔要蔥',
    jp: 'わさび抜きでお願いします。',
    kana: 'わさび ぬき で おねがいします。',
    romaji: 'Wasabi nuki de onegaishimasu.',
    tip: '「〇〇抜き (nuki)」= 走〇〇。例如走蔥係「ねぎ抜き (negi nuki)」。'
  },
  {
    id: 'food-6',
    cat: 'food',
    yue: '唔該埋單！',
    jp: 'お会計をお願いします。',
    kana: 'おかいけい を おねがいします。',
    romaji: 'Okaikei o onegaishimasu.',
    tip: '好多日本餐廳係攞住枱面張單直接去門口收銀處 (レジ) 俾錢。'
  },

  // 機場交通
  {
    id: 'transit-1',
    cat: 'transit',
    yue: '請問車站喺邊度？',
    jp: '駅はどこですか？',
    kana: 'えき は どこ ですか？',
    romaji: 'Eki wa doko desu ka?',
    tip: '把「駅」換成任何地方都得，例如「トイレはどこですか？(廁所喺邊？)」。'
  },
  {
    id: 'transit-2',
    cat: 'transit',
    yue: '呢架車去唔去新宿？',
    jp: 'この電車は新宿に行きますか？',
    kana: 'この でんしゃ は しんじゅく に いきますか？',
    romaji: 'Kono densha wa Shinjuku ni ikimasu ka?',
    tip: '可以換成任何目的地地名，或者直接展示大字俾月台職員睇。'
  },
  {
    id: 'transit-3',
    cat: 'transit',
    yue: '我想買一張去機場嘅車飛',
    jp: '空港までの切符を一枚ください。',
    kana: 'くうこう まで の きっぷ を いちまい ください。',
    romaji: 'Kuukou made no kippu o ichimai kudasai.',
    tip: '機場 = くうこう (kuukou)，車票 = きっぷ (kippu)。'
  },
  {
    id: 'transit-4',
    cat: 'transit',
    yue: '唔該幫我增值（IC卡 / Suica / ICOCA）',
    jp: 'チャージをお願いします。',
    kana: 'チャージ を おねがいします。',
    romaji: 'Chaaji o onegaishimasu.',
    tip: '便利店收銀處或者車站售票機都可以做「チャージ (Charge)」。'
  },
  {
    id: 'transit-5',
    cat: 'transit',
    yue: '唔該去呢個地址（搭的士用）',
    jp: 'この住所までお願いします。',
    kana: 'この じゅうしょ まで おねがいします。',
    romaji: 'Kono juusho made onegaishimasu.',
    tip: '配合 Google Maps 嘅日文地址畫面俾司機睇最穩陣。'
  },

  // 購物退稅
  {
    id: 'shop-1',
    cat: 'shopping',
    yue: '請問呢個幾多錢？',
    jp: 'これはいくらですか？',
    kana: 'これ は いくら ですか？',
    romaji: 'Kore wa ikura desu ka?',
    tip: '「いくら (ikura)」= 幾多錢。注意同三文魚籽讀音一樣但語氣唔同！'
  },
  {
    id: 'shop-2',
    cat: 'shopping',
    yue: '請問可唔可以退稅（免稅）？',
    jp: '免税はできますか？',
    kana: 'めんぜい は できますか？',
    romaji: 'Menzei wa dekimasu ka?',
    tip: '記得隨身帶護照正本（パスポート），一般未稅滿 5,000 日圓可退稅。'
  },
  {
    id: 'shop-3',
    cat: 'shopping',
    yue: '可以用信用卡嗎？',
    jp: 'クレジットカードは使えますか？',
    kana: 'クレジットカード は つかえますか？',
    romaji: 'Kurejitto kaado wa tsukaemasu ka?',
    tip: '簡稱講「カードは使えますか？」日本人完全聽得明。'
  },
  {
    id: 'shop-4',
    cat: 'shopping',
    yue: '唔需要膠袋，唔該',
    jp: '袋は大丈夫です。',
    kana: 'ふくろ は だいじょうぶ です。',
    romaji: 'Fukuro wa daijoubu desu.',
    tip: '日本便利店同藥妝店膠袋要收費，店員問「袋はいりますか？」就可以咁答。'
  },
  {
    id: 'shop-5',
    cat: 'shopping',
    yue: '請問有冇細啲 / 大啲嘅碼？',
    jp: 'もう少し大きいサイズはありますか？',
    kana: 'もうすこし おおきい サイズ は ありますか？',
    romaji: 'Mou sukoshi ookii saizu wa arimasu ka?',
    tip: '大啲 = おおきい (ookii)，細啲 = ちいさい (chiisai)。'
  },

  // 酒店入住
  {
    id: 'hotel-1',
    cat: 'hotel',
    yue: '唔該，我想辦理入住（Check-in）',
    jp: 'チェックインをお願いします。',
    kana: 'チェックイン を おねがいします。',
    romaji: 'Chekkuin o onegaishimasu.',
    tip: '講完遞上護照同預訂確認畫面即可。'
  },
  {
    id: 'hotel-2',
    cat: 'hotel',
    yue: '請問可唔可以寄存行李？',
    jp: '荷物を預かってもらえますか？',
    kana: 'にもつ を あずかって もらえますか？',
    romaji: 'Nimotsu o azukatte moraemasu ka?',
    tip: 'Check-in 前或者 Check-out 後想行街必用！'
  },
  {
    id: 'hotel-3',
    cat: 'hotel',
    yue: '請問 Wi-Fi 密碼係咩？',
    jp: 'Wi-Fiのパスワードは何ですか？',
    kana: 'ワイファイ の パスワード は なん ですか？',
    romaji: 'Waifai no pasuwaado wa nan desu ka?',
    tip: '多數寫喺房卡套或者電視歡迎畫面入面。'
  },
  {
    id: 'hotel-4',
    cat: 'hotel',
    yue: '唔該，我想辦理退房（Check-out）',
    jp: 'チェックアウトをお願いします。',
    kana: 'チェックアウト を おねがいします。',
    romaji: 'Chekkuauto o onegaishimasu.',
    tip: '退房時記得交還房卡（ルームキー）。'
  },

  // 問路求助
  {
    id: 'help-1',
    cat: 'help',
    yue: '唔好意思，請問洗手間喺邊？',
    jp: 'すみません、トイレはどこですか？',
    kana: 'すみません、トイレ は どこ ですか？',
    romaji: 'Sumimasen, toire wa doko desu ka?',
    tip: '日本商場、便利店、車站都會寫「トイレ」或「お手洗い (おてあらい)」。'
  },
  {
    id: 'help-2',
    cat: 'help',
    yue: '對唔住，我唔識講日文',
    jp: 'すみません、日本語がわかりません。',
    kana: 'すみません、にほんご が わかりません。',
    romaji: 'Sumimasen, Nihongo ga wakarimasen.',
    tip: '禮貌講明自己唔太識日文，對方通常會放慢語速或者轉用簡單英文/翻譯機。'
  },
  {
    id: 'help-3',
    cat: 'help',
    yue: '可唔可以講慢少少 / 再講一次？',
    jp: 'もう一度ゆっくりお願いします。',
    kana: 'もういちど ゆっくり おねがいします。',
    romaji: 'Mou ichido yukkuri onegaishimasu.',
    tip: '「ゆっくり (yukkuri)」= 慢慢地，非常禮貌又實用。'
  },
  {
    id: 'help-4',
    cat: 'help',
    yue: '唔該可唔可以幫我哋影張相？',
    jp: '写真を撮っていただけますか？',
    kana: 'しゃしん を とって いただけますか？',
    romaji: 'Shashin o totte itadakemasu ka?',
    tip: '影完記得講「ありがとうございます！(Arigatou gozaimasu!)」多謝人。'
  },
  {
    id: 'help-5',
    cat: 'help',
    yue: '唔好意思，我唔見咗嘢（求助用）',
    jp: 'すみません、忘れ物をしました。',
    kana: 'すみません、わすれもの を しました。',
    romaji: 'Sumimasen, wasuremono o shimashita.',
    tip: '車站遺失物品可以搵站務室「駅員室」或警察交番「交番 (こうばん)」。'
  }
];

export const KATAKANA_SIGNS = [
  // 飲食餐牌
  { jp: 'ラーメン', romaji: 'raamen', yue: '拉麵', origin: '拉麵 (Ramen)', cat: '飲食', icon: '🍜' },
  { jp: 'コーヒー', romaji: 'koohii', yue: '咖啡', origin: 'Coffee', cat: '飲食', icon: '☕' },
  { jp: 'アイス', romaji: 'aisu', yue: '凍飲 / 雪糕', origin: 'Ice', cat: '飲食', icon: '🧊' },
  { jp: 'ホット', romaji: 'hotto', yue: '熱飲', origin: 'Hot', cat: '飲食', icon: '🔥' },
  { jp: 'ビール', romaji: 'biiru', yue: '啤酒', origin: 'Beer', cat: '飲食', icon: '🍺' },
  { jp: 'ケーキ', romaji: 'keeki', yue: '蛋糕', origin: 'Cake', cat: '飲食', icon: '🍰' },
  { jp: 'メニュー', romaji: 'menyuu', yue: '餐牌', origin: 'Menu', cat: '飲食', icon: '📋' },
  { jp: 'テイクアウト', romaji: 'teikuauto', yue: '外賣自取', origin: 'Takeout', cat: '飲食', icon: '🥡' },
  { jp: 'セット', romaji: 'setto', yue: '套餐', origin: 'Set', cat: '飲食', icon: '🍱' },
  { jp: 'サラダ', romaji: 'sarada', yue: '沙律', origin: 'Salad', cat: '飲食', icon: '🥗' },

  // 街頭與設施
  { jp: 'トイレ', romaji: 'toire', yue: '洗手間', origin: 'Toilet', cat: '設施', icon: '🚻' },
  { jp: 'レジ', romaji: 'reji', yue: '收銀處', origin: 'Register', cat: '設施', icon: '💳' },
  { jp: 'コンビニ', romaji: 'konbini', yue: '便利店', origin: 'Convenience Store', cat: '設施', icon: '🏪' },
  { jp: 'ホテル', romaji: 'hoteru', yue: '酒店', origin: 'Hotel', cat: '設施', icon: '🏨' },
  { jp: 'エレベーター', romaji: 'erebeetaa', yue: '升降機（𨋢）', origin: 'Elevator', cat: '設施', icon: '🛗' },
  { jp: 'エスカレーター', romaji: 'esukareetaa', yue: '扶手電梯', origin: 'Escalator', cat: '設施', icon: '🪜' },
  { jp: 'ロッカー', romaji: 'rokkaa', yue: '投幣儲物櫃', origin: 'Locker', cat: '設施', icon: '🔐' },
  { jp: 'ドラッグストア', romaji: 'doraggusutoa', yue: '藥妝店', origin: 'Drugstore', cat: '設施', icon: '💊' },

  // 交通與購物
  { jp: 'タクシー', romaji: 'takushii', yue: '的士', origin: 'Taxi', cat: '交通購物', icon: '🚕' },
  { jp: 'バス', romaji: 'basu', yue: '巴士', origin: 'Bus', cat: '交通購物', icon: '🚌' },
  { jp: 'チケット', romaji: 'chiketto', yue: '門票 / 車票', origin: 'Ticket', cat: '交通購物', icon: '🎫' },
  { jp: 'セール', romaji: 'seeru', yue: '大減價', origin: 'Sale', cat: '交通購物', icon: '🏷️' },
  { jp: 'レシート', romaji: 'reshiito', yue: '收據', origin: 'Receipt', cat: '交通購物', icon: '🧾' },
  { jp: 'パスポート', romaji: 'pasupooto', yue: '護照', origin: 'Passport', cat: '交通購物', icon: '🛂' }
];
