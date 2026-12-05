export type QuestionPart = 'foundation' | 'challenge';
export type DifficultyTier = 'beginner' | 'intermediate' | 'advanced';

export type SpriteCharacterId =
  | 'player'
  | 'guide'
  | 'quyuan'
  | 'captain'
  | 'xuanzang'
  | 'qinshihuang'
  | 'historian'
  | 'zhugeliang'
  | 'cailun'
  | 'wuzetian'
  | 'zhenghe'
  | 'elder'
  | 'zhangqian'
  | 'simaqian'
  | 'xiangyu'
  | 'examiner'
  | 'taizong'
  | 'villager_zongzi'
  | 'villager_child'
  | 'villager_scholar'
  | 'villager_merchant';

export interface McOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface QuizQuestion {
  id: number; // Ordered 1..15 from easiest to hardest for primary school students
  originalNumber: number; // Original question number from user's prompt
  part: QuestionPart;
  difficultyTier: DifficultyTier;
  gradeLabel: string; // Primary school comprehension guide
  stars: 1 | 2 | 3;
  zoneId: 1 | 2 | 3;
  category: string;
  era: string;
  eraYear: string;
  question: string;
  kidFriendlyNote: string; // Easy-to-understand explanation of terms for primary schoolers
  options?: McOption[];
  correctOption?: 'A' | 'B' | 'C' | 'D';
  referenceAnswer: string;
  acceptedAnswers?: string[];
  answerLengthHint?: string;
  wordBankChoices?: string[]; // Optional kid-friendly character tiles revealed on Hint 3 for challenge mode
  explanation: string;
  hints: [string, string, string]; // 3 super detailed progressive hints!
  eliminatedOptionsOnHint3?: Array<'A' | 'B' | 'C' | 'D'>;
  // Pixel-art NPC & map placement
  npcSprite: SpriteCharacterId;
  npcName: string;
  npcRole: string;
  npcGreeting: string;
  npcCorrectSay: string;
  npcWrongSay: string;
  mapX: number; // Grid column (0..15)
  mapY: number; // Grid row (0..9)
  landmarkLabel: string;
}

export interface ZoneInfo {
  id: 1 | 2 | 3;
  tier: DifficultyTier;
  title: string;
  subtitle: string;
  gradeLabel: string;
  stars: 1 | 2 | 3;
  description: string;
  groundColor: string;
  pathColor: string;
  accentColor: string;
}

export interface StrollingVillager {
  id: string;
  zoneId: 1 | 2 | 3;
  sprite: SpriteCharacterId;
  name: string;
  role: string;
  startX: number;
  startY: number;
  patrol: Array<{ x: number; y: number }>;
  lines: string[];
}

export const PIXEL_ASSETS = {
  titleBanner: '/src/assets/images/pixel_chinese_village_banner_1796323525766.jpg',
} as const;

export const GAME_ZONES: ZoneInfo[] = [
  {
    id: 1,
    tier: 'beginner',
    title: '第一區：初小入門村',
    subtitle: '生活節日、著名發明與地標（第 1–5 題）',
    gradeLabel: '小一至小二程度・★ 淺易入門',
    stars: 1,
    description: '由小朋友最熟悉的端午糉子、指南針、西遊記故事與萬里長城開始冒險！',
    groundColor: '#6EA85C',
    pathColor: '#E3CFA6',
    accentColor: '#15803D',
  },
  {
    id: 2,
    tier: 'intermediate',
    title: '第二區：中小進階城',
    subtitle: '名人事蹟、古代科技與香港古蹟（第 6–10 題）',
    gradeLabel: '小三至小四程度・★★ 進階探索',
    stars: 2,
    description: '拜訪諸葛亮、蔡倫、武則天、鄭和與香港元朗屏山長老，學會細心分辨朝代人物！',
    groundColor: '#76A068',
    pathColor: '#D6C6A9',
    accentColor: '#B45309',
  },
  {
    id: 3,
    tier: 'advanced',
    title: '第三區：高小挑戰殿',
    subtitle: '自行輸入作答・成語、史書與盛世（第 11–15 題）',
    gradeLabel: '小五至小六程度・★★★ 挑戰高手',
    stars: 3,
    description: '踏入皇城殿堂親手寫出答案！每題都有超詳細三層錦囊及字卡幫手陪你過關。',
    groundColor: '#8B9A6B',
    pathColor: '#DDD2BE',
    accentColor: '#B91C1C',
  },
];

export const STROLLING_VILLAGERS: StrollingVillager[] = [
  {
    id: 'v-zongzi',
    zoneId: 1,
    sprite: 'villager_zongzi',
    name: '賣糉陳姨',
    role: '河邊小販',
    startX: 5,
    startY: 6,
    patrol: [
      { x: 5, y: 6 },
      { x: 6, y: 6 },
      { x: 7, y: 6 },
      { x: 6, y: 6 },
    ],
    lines: [
      '熱辣辣嘅鹹肉糉出爐啦！行去左邊河邊搵屈原叔叔傾下計啦！',
      '小提示：唔識答唔使怕，入到題目可以撳「阿墨錦囊」睇詳細故事提示㗎！',
      '用鍵盤方向鍵、WASD，或者直接用滑鼠點想去嘅人物，都可以行過去㗎！',
    ],
  },
  {
    id: 'v-child',
    zoneId: 1,
    sprite: 'villager_child',
    name: '小豆丁',
    role: '村口玩伴',
    startX: 10,
    startY: 5,
    patrol: [
      { x: 10, y: 5 },
      { x: 10, y: 6 },
      { x: 9, y: 6 },
      { x: 9, y: 5 },
    ],
    lines: [
      '嘩！原來《西遊記》入面嘅唐三藏，真係歷史上存在過嘅高僧！',
      '答完呢一區全部 5 位人物，就可以升級行去「中小進階城」喇！',
    ],
  },
  {
    id: 'v-scholar',
    zoneId: 2,
    sprite: 'villager_scholar',
    name: '屏山小書生',
    role: '書院學生',
    startX: 7,
    startY: 5,
    patrol: [
      { x: 7, y: 5 },
      { x: 8, y: 5 },
      { x: 9, y: 5 },
      { x: 8, y: 5 },
    ],
    lines: [
      '我住喺香港元朗屏山！我哋嗰度有一座好靚嘅六角形古塔叫聚星樓！',
      '聽講蔡倫大人改良咗造紙術之後，大家寫字畫畫方便咗好多倍！',
    ],
  },
  {
    id: 'v-merchant',
    zoneId: 3,
    sprite: 'villager_merchant',
    name: '絲路小商隊',
    role: '西域旅人',
    startX: 7,
    startY: 5,
    patrol: [
      { x: 6, y: 5 },
      { x: 7, y: 5 },
      { x: 8, y: 5 },
      { x: 7, y: 5 },
    ],
    lines: [
      '歡迎來到高小挑戰殿！呢度要自己輸入中文答案，寫繁體或者簡體都得！',
      '如果諗唔起點寫某個字，開到「錦囊三」仲可以撳提示字卡幫你拼答案㗎！',
    ],
  },
];

// Reordered strictly from easiest (primary 1-2 friendly) to hardest (primary 5-6 challenge)
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ========================
  // 第一區：初小入門村（★ 一星・小一至小二程度・第 1–5 題）
  // ========================
  {
    id: 1,
    originalNumber: 6,
    part: 'foundation',
    difficultyTier: 'beginner',
    gradeLabel: '小一至小二程度',
    stars: 1,
    zoneId: 1,
    category: '傳統節日',
    era: '戰國時期',
    eraYear: '公元前 278 年',
    question:
      '每年農曆五月初五的端午節，人們吃糉子和賽龍舟，主要是為了紀念戰國時期楚國的哪一位愛國詩人？',
    kidFriendlyNote: '「愛國詩人」是指非常愛護自己國家、又很會寫詩的人。',
    options: [
      { key: 'A', text: '李白' },
      { key: 'B', text: '杜甫' },
      { key: 'C', text: '屈原' },
      { key: 'D', text: '蘇軾' },
    ],
    correctOption: 'C',
    referenceAnswer: 'C. 屈原',
    explanation:
      '屈原投汨羅江殉國後，百姓划船打撈並投糉子入江以免魚蝦咬食其遺體，演變成端午節習俗。',
    hints: [
      '【故事小線索】兩千多年前，楚國有一位忠心的詩人，因為看見自己的國家快要被敵人打敗，非常傷心，就在五月初五跳進了「汨羅江」。百姓很捨不得他，急忙划著龍舟去救他，又把包好的米糉丟進江裡餵魚蝦，希望魚蝦不要咬傷他！',
      '【讀題偵探術】請留意題目說的朝代是「戰國時期」（非常久遠的古代）。選項裡面有幾位雖然都是大詩人，但他們活在比戰國晚很多年的唐朝和宋朝，所以一定要找住在「楚國」的那一位！',
      '【終極幫手・排除法】李白（詩仙）和杜甫（詩聖）都是唐朝的大詩人，蘇軾是宋朝文學家，他們都不是戰國楚國人。系統已幫你劃走 A（李白）和 B（杜甫），剩下兩個裡姓「屈」的就是答案！',
    ],
    eliminatedOptionsOnHint3: ['A', 'B'],
    npcSprite: 'quyuan',
    npcName: '屈原',
    npcRole: '楚國愛國詩人',
    npcGreeting: '小朋友你好！河上龍舟鼓聲隆隆，你知道端午節大家食糉係紀念邊個嗎？',
    npcCorrectSay: '答得啱極喇！你對傳統節日好熟悉，拎走第一顆歷史星星啦！',
    npcWrongSay: '唔緊要，聽完端午節嘅小故事，下次見到龍舟同糉子就會即刻記得我啦！',
    mapX: 2,
    mapY: 3,
    landmarkLabel: '汨羅河畔',
  },
  {
    id: 2,
    originalNumber: 2,
    part: 'foundation',
    difficultyTier: 'beginner',
    gradeLabel: '小一至小二程度',
    stars: 1,
    zoneId: 1,
    category: '四大發明',
    era: '宋朝',
    eraYear: '公元 960–1279 年',
    question: '中國古代四大發明中，哪一項發明大大促進了航海事業與地理大發現？',
    kidFriendlyNote: '「航海事業」就是駕駛大船在無邊無際的大海上航行和探險。',
    options: [
      { key: 'A', text: '造紙術' },
      { key: 'B', text: '印刷術' },
      { key: 'C', text: '火藥' },
      { key: 'D', text: '指南針' },
    ],
    correctOption: 'D',
    referenceAnswer: 'D. 指南針',
    explanation: '指南針在宋代廣泛應用於航海，使船隻在陰天或黑夜也能辨別方向。',
    hints: [
      '【故事小線索】想像一下你正開著大帆船出海，突然天黑又起大霧，看不到太陽也看不到星星，四周全是海水！這時候船長最需要一個利用「磁鐵」力量、永遠幫你指出南北方向的小工具。',
      '【讀題偵探術】題目問的是幫到「航海」的發明。想一想四個選項各自的用途：寫字看書用的是紙和印刷，放煙花打仗用的是火藥，那幫船隻「認路、找方向」的是哪一個呢？',
      '【終極幫手・排除法】造紙術是用來做紙張的，印刷術是用來大量印書的，兩者都跟在海上分辨方向無關。已幫你劃走 A（造紙術）和 B（印刷術），名字裡面有「南」字（代表方向）的就是正確答案！',
    ],
    eliminatedOptionsOnHint3: ['A', 'B'],
    npcSprite: 'captain',
    npcName: '宋代老船長',
    npcRole: '遠洋帆船船長',
    npcGreeting: '起錨出海囉！小探險家，我哋喺黑夜大海唔會迷路，全靠邊一件古代大發明？',
    npcCorrectSay: '太棒了！有咗指南針，我哋無論晴天定落雨都唔會蕩失路！',
    npcWrongSay: '記住呀，行船最緊要認清東南西北，就係靠有磁針指向南方嘅「指南針」！',
    mapX: 6,
    mapY: 2,
    landmarkLabel: '宋代碼頭',
  },
  {
    id: 3,
    originalNumber: 4,
    part: 'foundation',
    difficultyTier: 'beginner',
    gradeLabel: '小一至小二程度',
    stars: 1,
    zoneId: 1,
    category: '中外交流',
    era: '唐朝',
    eraYear: '公元 627–645 年',
    question: '唐朝時期，哪一位高僧歷經千辛萬苦前往天竺（今印度）取經，並寫成《大唐西域記》？',
    kidFriendlyNote: '「高僧」是很有學問的出家人；「天竺」是古代對印度的稱呼。',
    options: [
      { key: 'A', text: '鑑真' },
      { key: 'B', text: '玄奘' },
      { key: 'C', text: '法顯' },
      { key: 'D', text: '慧能' },
    ],
    correctOption: 'B',
    referenceAnswer: 'B. 玄奘',
    explanation: '玄奘法師西行取經的故事，後來成為古典名著《西遊記》的創作原型。',
    hints: [
      '【故事小線索】你一定聽過孫悟空、豬八戒和沙僧保護「唐三藏」去西天取經的故事吧！其實在真實的唐朝歷史裡，真的有一位了不起的法師，一個人翻過沙漠和雪山，走了十幾年去印度把佛經帶回中國！',
      '【讀題偵探術】留意題目兩個關鍵詞：「唐朝」和「往西去印度取經」。這位法師被後人尊稱為唐三藏，他原本的法號是兩個字，第一個字是「玄」。',
      '【終極幫手・排除法】鑑真大師也是唐朝高僧，但他是坐船「向東去日本」傳道，不是向西去印度；慧能則是在中國南方弘法的禪宗大師。已幫你劃走 A（鑑真）和 D（慧能），剩下兩個裡面找「玄」開頭的法師吧！',
    ],
    eliminatedOptionsOnHint3: ['A', 'D'],
    npcSprite: 'xuanzang',
    npcName: '玄奘法師',
    npcRole: '西行求法高僧',
    npcGreeting: '阿彌陀佛！貧僧從長安出發，歷時十餘載遠赴天竺取經，小朋友認得貧僧的法號嗎？',
    npcCorrectSay: '善哉善哉！你連《大唐西域記》同《西遊記》的由來都一清二楚！',
    npcWrongSay: '記住啦，真實歷史中去天竺取經的唐三藏，法號正是「玄奘」！',
    mapX: 10,
    mapY: 2,
    landmarkLabel: '大雁塔前',
  },
  {
    id: 4,
    originalNumber: 8,
    part: 'foundation',
    difficultyTier: 'beginner',
    gradeLabel: '小一至小二程度',
    stars: 1,
    zoneId: 1,
    category: '世界奇觀',
    era: '秦朝',
    eraYear: '公元前 215 年',
    question: '「萬里長城」最早是由哪一位君主下令將戰國時期各國的長城連接並修築而成的？',
    kidFriendlyNote: '「君主」是指古代國家的最高統治者（國王或皇帝）。',
    options: [
      { key: 'A', text: '漢武帝' },
      { key: 'B', text: '秦始皇' },
      { key: 'C', text: '唐太宗' },
      { key: 'D', text: '明成祖' },
    ],
    correctOption: 'B',
    referenceAnswer: 'B. 秦始皇',
    explanation: '秦始皇統一六國後，派大將蒙恬北擊匈奴，並連接修築萬里長城以作防禦。',
    hints: [
      '【故事小線索】很久以前，北方有游牧民族「匈奴」常常騎馬南下搶東西。剛剛統一全國的第一位皇帝，為了保護老百姓，就派大將軍蒙恬帶著幾十萬人，把以前各國一段段的城牆連成一條像巨龍一樣的「萬里長城」！',
      '【讀題偵探術】請看題目裡的時間線索：「將『戰國時期』各國的長城連接起來」。想一想，是哪一位皇帝剛剛結束了戰國時期、又留下兵馬俑呢？',
      '【終極幫手・排除法】唐太宗（唐朝）和明成祖（明朝）都比戰國時期晚了八百至一千多年，當然不是「最早」下令修築長城的人。已幫你劃走 C（唐太宗）和 D（明成祖），中國第一位「始皇帝」就是答案！',
    ],
    eliminatedOptionsOnHint3: ['C', 'D'],
    npcSprite: 'qinshihuang',
    npcName: '秦始皇',
    npcRole: '第一位皇帝',
    npcGreeting: '朕命大將蒙恬北擊匈奴，將各國舊城牆連成萬里巨龍！小朋友，你知不知道是誰下令的？',
    npcCorrectSay: '好眼力！正是朕秦始皇下令連接修築萬里長城，保護北方邊疆！',
    npcWrongSay: '要記住「最早」把戰國長城連起來的，就是統一六國的秦始皇呀！',
    mapX: 13,
    mapY: 3,
    landmarkLabel: '北疆烽火台',
  },
  {
    id: 5,
    originalNumber: 1,
    part: 'foundation',
    difficultyTier: 'beginner',
    gradeLabel: '小一至小二程度',
    stars: 1,
    zoneId: 1,
    category: '大一統王朝',
    era: '秦朝',
    eraYear: '公元前 221 年',
    question: '中國歷史上第一個統一全國的朝代是哪一個？',
    kidFriendlyNote: '「統一全國」是指原本分裂成很多小國的中國，第一次合併成一個完整的大國家。',
    options: [
      { key: 'A', text: '夏朝' },
      { key: 'B', text: '商朝' },
      { key: 'C', text: '秦朝' },
      { key: 'D', text: '漢朝' },
    ],
    correctOption: 'C',
    referenceAnswer: 'C. 秦朝',
    explanation: '公元前221年，秦始皇滅六國，建立中國歷史上第一個大一統中央集權王朝。',
    hints: [
      '【故事小線索】在戰國時代，中國分成了七個互相打仗的國家（齊、楚、燕、韓、趙、魏、秦）。最後最西邊那個強大的國家把另外六個國家全部收服，統一了文字、錢幣和馬車輪子的寬度，讓全國變成一家人！',
      '【讀題偵探術】剛剛在第 4 題見到的「秦始皇」就是這個朝代的開國皇帝！只要看看他名字的第一個字，就能立刻知道這個朝代叫甚麼名字。',
      '【終極幫手・排除法】夏朝和商朝雖然很早出現，但那時候各地還有很多部落和諸侯，並未形成中央統一的大帝國；漢朝則是在這個朝代之後才建立的。已幫你劃走 A（夏朝）和 B（商朝），答案就呼之欲出啦！',
    ],
    eliminatedOptionsOnHint3: ['A', 'B'],
    npcSprite: 'historian',
    npcName: '咸陽史官',
    npcRole: '朝代記錄官',
    npcGreeting: '初小入門村最後一關！剛才拜訪完秦始皇，考考你：中國第一個統一全國的朝代叫甚麼？',
    npcCorrectSay: '恭喜你通關初小入門村！秦朝就是第一個大一統王朝，可以進軍中小進階城囉！',
    npcWrongSay: '哈，貼士就在秦始皇的名字裡——第一個統一全國的朝代就是「秦朝」！',
    mapX: 13,
    mapY: 7,
    landmarkLabel: '咸陽竹簡亭',
  },

  // ========================
  // 第二區：中小進階城（★★ 二星・小三至小四程度・第 6–10 題）
  // ========================
  {
    id: 6,
    originalNumber: 3,
    part: 'foundation',
    difficultyTier: 'intermediate',
    gradeLabel: '小三至小四程度',
    stars: 2,
    zoneId: 2,
    category: '三國典故',
    era: '三國時期',
    eraYear: '公元 207 年',
    question: '著名的歷史故事「三顧草廬」中，劉備三次親自拜訪哪一位智者，邀請他出山相助？',
    kidFriendlyNote: '「三顧草廬」意思是「三次誠心拜訪住在茅草屋裡的有才華的人」。',
    options: [
      { key: 'A', text: '諸葛亮' },
      { key: 'B', text: '司馬懿' },
      { key: 'C', text: '周瑜' },
      { key: 'D', text: '曹操' },
    ],
    correctOption: 'A',
    referenceAnswer: 'A. 諸葛亮',
    explanation: '劉備三顧草廬請出諸葛亮，成為中國歷史上禮賢下士的佳話。',
    hints: [
      '【故事小線索】東漢末年，劉備聽說隆中有一位人稱「臥龍先生」的絕世聰明人。劉備第一次和第二次冒著風雪去他家都沒見到人，第三次更等到他睡午覺醒來才誠懇請教，結果這位拿著羽毛扇的軍師終於被感動，出來幫劉備打天下！',
      '【讀題偵探術】四個選項都是《三國演義》的大人物！但要分清楚陣營：劉備是「蜀國」的老大，所以他請的軍師一定也是蜀國最著名的丞相——還會草船借箭、借東風和擺空城計喔！',
      '【終極幫手・排除法】曹操是劉備最大的對手（魏國），司馬懿是魏國的軍師，周瑜是東吳（孫權）的大都督。已幫你劃走 B（司馬懿）和 D（曹操），幫劉備出謀劃策的正是手持羽扇的軍師！',
    ],
    eliminatedOptionsOnHint3: ['B', 'D'],
    npcSprite: 'zhugeliang',
    npcName: '諸葛亮',
    npcRole: '蜀漢智慧軍師',
    npcGreeting: '羽扇輕搖，歡迎來到中小進階城！劉備將軍三次到隆中茅廬拜訪的，正是哪一位智者？',
    npcCorrectSay: '果然機智過人！劉備禮賢下士的精神，至今仍值得我們學習。',
    npcWrongSay: '記住我的羽毛扇與「臥龍」稱號，劉備三顧草廬請出的正是諸葛亮（孔明）！',
    mapX: 2,
    mapY: 3,
    landmarkLabel: '隆中茅廬',
  },
  {
    id: 7,
    originalNumber: 9,
    part: 'foundation',
    difficultyTier: 'intermediate',
    gradeLabel: '小三至小四程度',
    stars: 2,
    zoneId: 2,
    category: '四大發明',
    era: '東漢',
    eraYear: '公元 105 年',
    question: '東漢時期，哪一位官員總結前人經驗並改進造紙技術，製成輕便又便宜的「蔡侯紙」？',
    kidFriendlyNote: '以前的人要把字刻在很重的竹片或昂貴的絲布上，改良造紙後大家就更容易讀書寫字了。',
    options: [
      { key: 'A', text: '張衡' },
      { key: 'B', text: '華佗' },
      { key: 'C', text: '蔡倫' },
      { key: 'D', text: '畢昇' },
    ],
    correctOption: 'C',
    referenceAnswer: 'C. 蔡倫',
    explanation: '蔡倫利用樹皮、麻頭、破布等原料造紙，推動了文化與知識的傳播。',
    hints: [
      '【故事小線索】古代的書是用一捆捆竹片綁起來的，看幾本書就要用馬車拉，重得不得了！東漢有一位很細心的官員，想到把樹皮、舊麻布、破魚網泡水搗碎再曬乾，竟然做出了又輕、又平、又便宜的好紙！',
      '【讀題偵探術】這題有一個超明顯的「破案密碼」藏在題目裡！請再看一次這款紙的名字——「蔡侯紙」！皇帝封他為龍亭侯，人們就用他的「姓氏」來稱呼這種紙，快找找哪個選項姓「蔡」吧！',
      '【終極幫手・排除法】張衡是發明測地震工具「地動儀」的科學家，華佗是古代著名的神醫，畢昇則是宋朝發明活字印刷術的工匠。已幫你劃走 A（張衡）和 B（華佗），姓「蔡」的那位就是正確答案！',
    ],
    eliminatedOptionsOnHint3: ['A', 'B'],
    npcSprite: 'cailun',
    npcName: '蔡倫',
    npcRole: '東漢造紙名臣',
    npcGreeting: '樹皮、麻頭加破布，居然可以變成雪白輕便的「蔡侯紙」！猜猜是哪一位官員改進的？',
    npcCorrectSay: '聰明！一眼就從「蔡侯紙」看穿了線索，讀書破萬卷靠的就是好紙！',
    npcWrongSay: '哈哈，下次記得看題目關鍵字喔！「蔡侯紙」就是東漢的蔡倫改進的！',
    mapX: 6,
    mapY: 2,
    landmarkLabel: '東漢紙坊',
  },
  {
    id: 8,
    originalNumber: 5,
    part: 'foundation',
    difficultyTier: 'intermediate',
    gradeLabel: '小三至小四程度',
    stars: 2,
    zoneId: 2,
    category: '歷史人物',
    era: '唐朝・武周',
    eraYear: '公元 690–705 年',
    question: '中國歷史上唯一一位獲得正史承認的女皇帝是誰？',
    kidFriendlyNote: '「正史承認」是指正式登上皇位、以皇帝身分統治國家，而不只是在背後幫忙管事的太后。',
    options: [
      { key: 'A', text: '慈禧太后' },
      { key: 'B', text: '呂雉（呂后）' },
      { key: 'C', text: '武則天' },
      { key: 'D', text: '楊貴妃' },
    ],
    correctOption: 'C',
    referenceAnswer: 'C. 武則天',
    explanation: '武則天在唐朝時期稱帝，改國號為「周」，是中國歷史上唯一的女皇帝。',
    hints: [
      '【故事小線索】中國古代幾百年來幾乎全部都是男皇帝，唯獨在唐朝有一位非常有才能的女子，她原本是唐高宗的皇后，後來正式穿起龍袍登基做皇帝，還把國號改成「周」，並鼓勵各地有才學的人參加考試做官！',
      '【讀題偵探術】請仔細比較四個選項的稱呼：慈禧是「太后」、呂雉是「皇后／太后」、楊貴妃是皇帝的「貴妃」，她們三個都從未正式坐上皇位稱「皇帝」喔！',
      '【終極幫手・排除法】清朝的慈禧太后只是「垂簾聽政」，唐朝的楊貴妃是宮廷妃子，兩人都不是女皇帝。已幫你劃走 A（慈禧太后）和 D（楊貴妃），還留下「無字碑」的那位女皇就是答案！',
    ],
    eliminatedOptionsOnHint3: ['A', 'D'],
    npcSprite: 'wuzetian',
    npcName: '武則天',
    npcRole: '一代女皇',
    npcGreeting: '小書童你好！史書上掌權的女子不少，但唯一正式登基稱帝的女皇帝究竟是誰？',
    npcCorrectSay: '答得好！分辨清楚「太后」、「貴妃」與正式「女皇帝」的分別，很細心！',
    npcWrongSay: '要留意「唯一正式稱帝」這句話喔，慈禧和呂后都是太后，只有武則天正式當上女皇帝！',
    mapX: 10,
    mapY: 2,
    landmarkLabel: '洛陽明堂',
  },
  {
    id: 9,
    originalNumber: 7,
    part: 'foundation',
    difficultyTier: 'intermediate',
    gradeLabel: '小三至小四程度',
    stars: 2,
    zoneId: 2,
    category: '海上絲路',
    era: '明朝',
    eraYear: '公元 1405–1433 年',
    question: '明朝時期，曾七次率領龐大船隊「下西洋」，遠航至東南亞、印度洋甚至非洲東岸的航海家是誰？',
    kidFriendlyNote: '「下西洋」是明朝對「向西航行到南洋與印度洋各國交流做生意」的說法。',
    options: [
      { key: 'A', text: '鄭和' },
      { key: 'B', text: '戚繼光' },
      { key: 'C', text: '鄭成功' },
      { key: 'D', text: '文天祥' },
    ],
    correctOption: 'A',
    referenceAnswer: 'A. 鄭和',
    explanation: '鄭和下西洋是世界航海史上的壯舉，促進了中國與亞非各國的貿易與文化交流。',
    hints: [
      '【故事小線索】六百多年前，明成祖（永樂帝）造了幾十艘比現代足球場還要長的大「寶船」，裝滿絲綢和青花瓷器，派一位航海家七次出遠門，去過三十多個國家，還從非洲帶回來大家從未見過的「長頸鹿」（當時以為是麒麟）呢！',
      '【讀題偵探術】小心陷阱！選項裡有兩位姓「鄭」的明朝名人：一位是和平出使、七次「下西洋」的大航海家（又稱三寶太監）；另一位「鄭成功」則是明末收復台灣的抗清將軍，千萬不要搞混喔！',
      '【終極幫手・排除法】戚繼光是明朝打擊海盜（倭寇）的將軍，文天祥則是南宋時期的忠臣。已幫你劃走 B（戚繼光）和 D（文天祥），剩下兩位姓鄭的，名字帶有「和平」的「和」字就是那位航海家！',
    ],
    eliminatedOptionsOnHint3: ['B', 'D'],
    npcSprite: 'zhenghe',
    npcName: '鄭和',
    npcRole: '明朝寶船航海家',
    npcGreeting: '寶船揚帆啦！我曾七次帶隊遠航至印度洋同非洲東岸，你知道我的名字嗎？',
    npcCorrectSay: '非常出色！你沒有把「鄭和」跟「鄭成功」混淆，真正厲害！',
    npcWrongSay: '記住呀，帶寶船「七下西洋」促進和平交流的，正是名字有「和」字的鄭和！',
    mapX: 13,
    mapY: 3,
    landmarkLabel: '寶船港口',
  },
  {
    id: 10,
    originalNumber: 10,
    part: 'foundation',
    difficultyTier: 'intermediate',
    gradeLabel: '小三至小四程度',
    stars: 2,
    zoneId: 2,
    category: '香港古蹟',
    era: '明朝',
    eraYear: '公元 1368–1398 年',
    question: '香港也有豐富的中國歷史遺跡！位於新界元朗屏山的「聚星樓」，是香港現存唯一的古塔，它建於哪一個朝代？',
    kidFriendlyNote: '「法定古蹟」是指香港政府正式立法保護、非常有歷史價值的古老建築物。',
    options: [
      { key: 'A', text: '唐朝' },
      { key: 'B', text: '宋朝' },
      { key: 'C', text: '明朝' },
      { key: 'D', text: '清朝' },
    ],
    correctOption: 'C',
    referenceAnswer: 'C. 明朝',
    explanation: '屏山聚星樓建於明朝洪武年間，距今已有六百多年歷史，現為香港法定古蹟。',
    hints: [
      '【故事小線索】在香港新界元朗屏山文物徑上，有一座青磚砌成、六角形的三層古塔叫「聚星樓」。據鄧氏族譜記載，祖先建這座塔是為了擋住北面的煞氣、防止水災，並祝福子孫讀書聰明、考上好功名！',
      '【讀題偵探術】我們可以用「年份推算法」來破案！聚星樓建於大約「六百多年前」的洪武年間（公元 1368–1398 年），正好跟上一題「鄭和下西洋」屬於同一個朝代！',
      '【終極幫手・排除法】唐朝距今已經超過一千年，宋朝也距今超過七百多年，都比聚星樓太古老了。「洪武」是皇帝朱元璋開國時用的年號。已幫你劃走 A（唐朝）和 B（宋朝），朱元璋建立的朝代就是答案！',
    ],
    eliminatedOptionsOnHint3: ['A', 'B'],
    npcSprite: 'elder',
    npcName: '屏山長老',
    npcRole: '香港文物守護人',
    npcGreeting: '歡迎來到元朗屏山！眼前呢座香港唯一現存古塔「聚星樓」有六百幾年歷史，知唔知邊個朝代起？',
    npcCorrectSay: '好叻呀！聚星樓正係建於明朝洪武年間！恭喜你完成中小進階城全部關卡！',
    npcWrongSay: '下次去元朗屏山文物徑玩嘅時候記得睇下啦，聚星樓係六百幾年前嘅「明朝」起㗎！',
    mapX: 13,
    mapY: 7,
    landmarkLabel: '屏山聚星樓',
  },

  // ========================
  // 第三區：高小挑戰殿（★★★ 三星・小五至小六程度・自行作答第 11–15 題）
  // ========================
  {
    id: 11,
    originalNumber: 14,
    part: 'challenge',
    difficultyTier: 'advanced',
    gradeLabel: '小五至小六程度',
    stars: 3,
    zoneId: 3,
    category: '中外交通',
    era: '西漢',
    eraYear: '公元前 138 年起',
    question:
      '漢代張騫出使西域後，開闢了一條連接中國與中亞、歐洲的重要陸上商道，因為當時中國輸往西方的商品以絲綢最具代表性而得名。請問這條商道叫甚麼？',
    kidFriendlyNote: '「西域」是漢朝對中國西部（現今新疆及中亞一帶）的統稱；「商道」就是商人運貨走的道路。',
    referenceAnswer: '絲綢之路',
    acceptedAnswers: ['絲綢之路', '丝绸之路', '絲路', '丝路', '陸上絲綢之路', '陆上丝绸之路'],
    answerLengthHint: '共 4 個中文字',
    wordBankChoices: ['絲', '綢', '之', '路', '茶', '馬', '古', '道'],
    explanation:
      '張騫兩度「鑿空」西域後，以長安為起點的絲綢之路逐漸貫通，成為古代歐亞大陸最重要的商貿與文明交流幹線。',
    hints: [
      '【故事小線索】西漢時，張騫帶著使團冒險走過沙漠與雪山，打通了通往西域的道路。從此駱駝商隊從長安出發，把中國又滑又漂亮的絲綢運到歐洲，又把西域的葡萄、胡蘿蔔、石榴和核桃帶回中國，大家今天才吃得到呢！',
      '【讀題偵探術】仔細讀題目後半句：「因為當時中國輸往西方的商品以『絲綢』最具代表性而得名」。所以這條路的名字，前面兩個字已經寫在題目裡了，就是「絲綢」！',
      '【終極幫手・拆字拼詞】答案一共 4 個字，意思是「絲綢的道路」。古文裡面「的」常用「之」字，道路就是「路」，合起來就是「絲綢之〇」！下方也為你打開了「像素字卡」，點選四個字就能自動幫你填上去！',
    ],
    npcSprite: 'zhangqian',
    npcName: '張騫',
    npcRole: '西域開拓使者',
    npcGreeting: '來到高小挑戰殿第一關！駱駝商隊鈴聲叮噹響，這條運送絲綢去西方的商道叫甚麼名字？',
    npcCorrectSay: '太棒了！正是「絲綢之路」！挑戰題第一關輕鬆拿下！',
    npcWrongSay: '記住把「絲綢」和「之路」合起來，就是連接東西方的「絲綢之路」喔！',
    mapX: 2,
    mapY: 3,
    landmarkLabel: '長安西市門',
  },
  {
    id: 12,
    originalNumber: 13,
    part: 'challenge',
    difficultyTier: 'advanced',
    gradeLabel: '小五至小六程度',
    stars: 3,
    zoneId: 3,
    category: '史書與人物',
    era: '西漢',
    eraYear: '約公元前 91 年',
    question:
      '西漢史學家司馬遷忍辱負重，撰寫了中國第一部紀傳體通史，被魯迅譽為「史家之絕唱，無韻之離騷」。請問這部史書的書名是甚麼？',
    kidFriendlyNote: '「紀傳體通史」是以記錄歷史人物故事為主、貫穿多個朝代的完整歷史書。',
    referenceAnswer: '《史記》',
    acceptedAnswers: ['史記', '史记', '太史公書', '太史公书'],
    answerLengthHint: '共 2 個中文字（可不用打書名號）',
    wordBankChoices: ['史', '記', '漢', '書', '春', '秋'],
    explanation:
      '《史記》全書共一百三十篇，記載了從上古傳說黃帝至漢武帝太初年間約三千年歷史，開創紀傳體史書體例。',
    hints: [
      '【故事小線索】司馬遷是西漢的太史令（專門記錄歷史的官員）。雖然他後來遭遇了非常痛苦的打擊，但他沒有放棄爸爸的遺願，每天埋頭寫作十幾年，把從黃帝到漢武帝整整三千年的歷史故事全部記錄下來！',
      '【讀題偵探術】這部超級出名的史書，書名竟然只有短短「兩個字」！意思就是「歷史的記錄」。想一想：「歷史」取一個字，「記錄」取一個字，合起來是甚麼呢？',
      '【終極幫手・拆字拼詞】答案只要填兩個字（不用打《》也可以）：第一個字是「歷史」的「史」，第二個字是「日記、筆記」的「記」——即「〇記」。你也可以直接點下方的像素字卡來拼出書名！',
    ],
    npcSprite: 'simaqian',
    npcName: '司馬遷',
    npcRole: '西漢偉大史學家',
    npcGreeting: '小探險家，我花費十多年心血寫成中國第一部紀傳體通史，你知道這部兩字書名嗎？',
    npcCorrectSay: '佩服佩服！正是《史記》！希望你也能像我一樣有恆心完成夢想！',
    npcWrongSay: '記住這兩個很簡潔的字：記錄歷史的書，就叫《史記》！',
    mapX: 6,
    mapY: 2,
    landmarkLabel: '太史書閣',
  },
  {
    id: 13,
    originalNumber: 12,
    part: 'challenge',
    difficultyTier: 'advanced',
    gradeLabel: '小五至小六程度',
    stars: 3,
    zoneId: 3,
    category: '成語與歷史',
    era: '秦末漢初',
    eraYear: '公元前 207 年',
    question:
      '成語「破釜沉舟」形容下定決心、不留退路、誓死一戰。請問這個典故與秦朝末年哪一位著名的軍事將領有關？',
    kidFriendlyNote: '「釜」是古代煮飯的大鍋；「破釜沉舟」就是把煮飯的鍋砸爛、把渡河的船鑿沉。',
    referenceAnswer: '項羽',
    acceptedAnswers: ['項羽', '项羽', '西楚霸王', '項籍', '项籍'],
    answerLengthHint: '共 2 個中文字（人名）',
    wordBankChoices: ['項', '羽', '劉', '邦', '韓', '信'],
    explanation:
      '鉅鹿之戰中，項羽下令砸破煮飯的鍋、鑿沉渡河的船，激勵士兵奮勇殺敵，大敗秦軍。',
    hints: [
      '【故事小線索】秦朝末年，強大的秦軍包圍了鉅鹿城，很多救兵都不敢上前。只有一位自稱「西楚霸王」的年輕將軍，帶著士兵過河之後，故意砸爛煮飯的鍋、弄沉船隻，每人只帶三天乾糧，告訴大家「不打贏就回不去」，結果竟然以少勝多大破秦軍！',
      '【讀題偵探術】這位秦末大將軍力氣大到可以舉起青銅大鼎，他後來還和漢高祖劉邦展開了「楚漢相爭」（中國象棋棋盤中間寫的「楚河漢界」就是他們的故事！），成語「四面楚歌」、「霸王別姬」也是講他喔！',
      '【終極幫手・拆字拼詞】答案是一個兩字人名：姓氏是「項鍊、項目」的「項」，名字是「羽毛」的「羽」！也可以點選下方像素字卡拼出將領的名字！',
    ],
    npcSprite: 'xiangyu',
    npcName: '項羽',
    npcRole: '西楚霸王將領',
    npcGreeting: '喝呀！鉅鹿之戰破釜沉舟、不留退路！小勇士，說出本將軍的名號吧！',
    npcCorrectSay: '好氣魄！正是本霸王項羽！你做事情也要有勇往直前的決心！',
    npcWrongSay: '記住「楚河漢界」裡楚國的那位霸王，就是砸鍋沉船的「項羽」呀！',
    mapX: 10,
    mapY: 2,
    landmarkLabel: '鉅鹿演武場',
  },
  {
    id: 14,
    originalNumber: 11,
    part: 'challenge',
    difficultyTier: 'advanced',
    gradeLabel: '小五至小六程度',
    stars: 3,
    zoneId: 3,
    category: '制度與文化',
    era: '隋唐時期',
    eraYear: '公元 605 年起',
    question:
      '中國古代自隋唐時期開始，推行了一項透過公開考試選拔政府官員的制度，讓寒門子弟也有機會憑真才實學晉身仕途。請問這項影響深遠的考試制度叫甚麼名稱？',
    kidFriendlyNote: '「寒門子弟」是指普通或家境不富裕家庭的孩子；「晉身仕途」就是考上官員為國家服務。',
    referenceAnswer: '科舉制度（或「科舉」）',
    acceptedAnswers: ['科舉制度', '科舉', '科舉制', '科举制度', '科举', '科举制'],
    answerLengthHint: '2 至 4 個中文字',
    wordBankChoices: ['科', '舉', '制', '度', '考', '試', '選', '官'],
    explanation:
      '隋唐開創並完善科舉制度，打破魏晉南北朝以來世族門閥壟斷仕途的局面，歷經千餘年成為古代取士核心制度。',
    hints: [
      '【故事小線索】在隋唐之前，想做大官往往要看爸爸爺爺是不是有錢有勢的貴族，普通讀書人根本沒機會。後來皇帝推出了「分科公開考試」的辦法，不管家裡窮還是富，只要讀書用功考第一名（狀元），就能當上政府官員！',
      '【讀題偵探術】這項制度從隋朝、唐朝一直沿用了一千三百多年直到清朝末年，民間故事常聽見的「考狀元」、「榜眼、探花」、「金榜題名」，全都是這項古代公開大考的內容！',
      '【終極幫手・拆字拼詞】意思就是「分『科』推『舉』人才的制度」。第一個字是「科學、科目」的「科」，第二個字是「舉手、選舉」的「舉」，寫「科舉」或「科舉制度」都算對！下方字卡也能幫你拼字喔！',
    ],
    npcSprite: 'examiner',
    npcName: '隋唐主考官',
    npcRole: '禮部貢院考官',
    npcGreeting: '歡迎來到貢院考場！這項讓寒門讀書人也能憑真本事考取狀元的公開考試制度叫甚麼？',
    npcCorrectSay: '金榜題名！正是「科舉制度」！你離終極滿分只差最後一關了！',
    npcWrongSay: '記得「分科舉才」四個字，古代這項公開考試制度就是「科舉制度」！',
    mapX: 13,
    mapY: 3,
    landmarkLabel: '長安貢院',
  },
  {
    id: 15,
    originalNumber: 15,
    part: 'challenge',
    difficultyTier: 'advanced',
    gradeLabel: '小五至小六程度',
    stars: 3,
    zoneId: 3,
    category: '盛世與治世',
    era: '唐朝',
    eraYear: '公元 627–649 年',
    question:
      '唐太宗李世民在位期間，政治清明、經濟繁榮、國力強盛，被史學家譽為中國歷史上的黃金時代之一。請問歷史上稱這個盛世為甚麼？（提示：四字成語／歷史專有名詞）',
    kidFriendlyNote: '「政治清明」意思是皇帝和官員都很公正不貪心，讓老百姓過著平安富足的好日子。',
    referenceAnswer: '貞觀之治',
    acceptedAnswers: ['貞觀之治', '贞观之治'],
    answerLengthHint: '共 4 個中文字',
    wordBankChoices: ['貞', '觀', '之', '治', '開', '元', '盛', '世'],
    explanation:
      '唐太宗年號「貞觀」，在位期間虛懷納諫（如魏徵）、輕徭薄賦、知人善任，開創了史稱「貞觀之治」的盛世氣象。',
    hints: [
      '【故事小線索】唐太宗李世民是一位很肯聽別人意見的明君！他身邊有一位敢講真話的大臣叫魏徵，經常當面指出皇帝的錯處，唐太宗不但沒生氣，還稱讚魏徵是自己的一面「鏡子」，因此國家越管越好，百姓安居樂業、夜不閉戶！',
      '【讀題偵探術】中國古代常常會用「皇帝的年號 ＋ 之治」來稱呼一個太平盛世（例如唐玄宗後來有「開元盛世」）。唐太宗在位時用的年號叫「貞觀」，而且記得玄奘法師也是在「貞觀年間」去西天取經的喔！',
      '【終極幫手・拆字拼詞】答案是四個字：前兩字是唐太宗年號「貞」（忠貞的貞）＋「觀」（參觀的觀），後兩字是「之治」（治理得很好），合起來就是「貞〇之治」！直接點下方像素字卡也可以輕鬆拼出！',
    ],
    npcSprite: 'taizong',
    npcName: '唐太宗李世民',
    npcRole: '終極關主・大唐明君',
    npcGreeting: '終極壓軸關！小探險家，史書將朕在位期間的太平盛世稱作甚麼四字專有名詞？',
    npcCorrectSay: '太了不起了！正是「貞觀之治」！你成功征服了全卷 15 道歷史挑戰！',
    npcWrongSay: '記住唐太宗的年號叫「貞觀」，所以這段太平盛世就叫做「貞觀之治」！',
    mapX: 13,
    mapY: 7,
    landmarkLabel: '太極殿廣場',
  },
];

export function normalizeAnswer(input: string): string {
  return input
    .trim()
    .replace(/[\s《》「」『』【】()（）.,，。、!！?？:：;；\-—_]/g, '')
    .toLowerCase();
}

export function checkChallengeAnswer(question: QuizQuestion, rawInput: string): boolean {
  const normalized = normalizeAnswer(rawInput);
  if (!normalized) return false;
  const targets = (question.acceptedAnswers ?? [question.referenceAnswer]).map(normalizeAnswer);
  return targets.includes(normalized);
}
