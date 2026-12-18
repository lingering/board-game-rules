/* 书架上的所有游戏。加一本新书：复制一段 { ... }，改好内容，放在最前面。
   Every game on the shelf. To add one, copy a { ... } block, edit it, and put it first.

   zh, en    names shown under the picture
   pdf       the file in rules/ (a .pdf or a .html page), or a full https:// link to another site ; leave '' to show the card as "coming soon"
   cover     a picture in covers/ (square works best) ; leave '' for a plain printed cover
   players   [fewest, most], or leave out
   by        the translator, if it isn't you
   also      extra words the search should find
   time, age, pages, tags   optional                                                   */
const GAMES = [
  {
    zh: '天国：拯救 桌游版', en: 'Kingdom Come: Deliverance – The Board Game',
    pdf: 'rules/kingdom-come-deliverance.pdf', cover: 'covers/kingdom-come-deliverance.svg?v=3',
    players: [1, 4], pages: 52, also: '天国拯救 KCD 波希米亚',
    tags: ['中英对照', '单人模式'], publisher: 'Czech Games Edition', added: '2026-12-18'
  },
  {
    zh: '奋进：深海', en: 'Endeavor: Deep Sea',
    pdf: 'rules/endeavor-deep-sea.pdf', cover: 'covers/endeavor-deep-sea.svg?v=3',
    players: [1, 4], pages: 16, also: '奋进深海 海洋',
    tags: ['中英对照', '单人模式'], publisher: 'Burnt Island Games / Grand Gamers Guild', added: '2026-12-18'
  },
  {
    zh: '零下六十度', en: 'Sixty Below',
    pdf: 'rules/sixty-below.pdf', cover: 'covers/sixty-below.svg?v=3',
    players: [1, 4], pages: 24, also: '-60° 南极',
    tags: ['中英对照', '单人模式'], publisher: 'Nanox Games', added: '2026-12-18'
  },
  {
    zh: '熵', en: 'Entropy',
    pdf: 'rules/entropy.pdf', cover: 'covers/entropy.svg?v=3',
    players: [1, 4], pages: 16, also: '宇宙 星系',
    tags: ['中英对照', '单人模式'], publisher: 'Board&Dice', added: '2026-12-18'
  },
  {
    zh: '卡尔·林奈', en: 'Carl von Linné',
    pdf: 'rules/carl-von-linne.pdf', cover: 'covers/carl-von-linne.svg?v=3',
    players: [1, 4], pages: 36, also: 'Linne Linnaeus 卡尔林奈 植物',
    tags: ['中英对照', '单人模式'], publisher: 'Pink Troubadour', added: '2026-12-18'
  },
  {
    zh: '钻探者', en: 'Drillers',
    pdf: 'rules/drillers.pdf', cover: 'covers/drillers.svg?v=3',
    players: [1, 4], pages: 20,
    tags: ['中英对照', '单人模式'], publisher: 'Czech Games Edition', added: '2026-12-18'
  },
  {
    zh: '姬路城：贸易', en: 'The White Castle: Bōeki',
    pdf: 'rules/the-white-castle-boeki.pdf', cover: 'covers/the-white-castle-boeki.svg?v=3',
    players: [1, 4], pages: 8, also: '白城堡 Boeki 贸易扩展',
    tags: ['中英对照', '扩展', '单人模式'], publisher: 'Devir', added: '2026-12-18'
  },
  {
    zh: '阿纳克遗迹：惊喜货运', en: 'Lost Ruins of Arnak: Surprise Shipment',
    pdf: 'rules/lost-ruins-of-arnak-surprise-shipment.pdf', cover: 'covers/lost-ruins-of-arnak-surprise-shipment.svg?v=3',
    players: [1, 4], pages: 8, also: 'Arnak',
    tags: ['中英对照', '扩展'], publisher: 'Czech Games Edition', added: '2026-12-18'
  },
  {
    zh: '伽利略的真理', en: "Galileo's Truth",
    pdf: 'rules/galileos-truth.pdf', cover: 'covers/galileos-truth.svg?v=3',
    players: [1, 4], pages: 8, also: 'Kovray 视频 试玩版',
    tags: ['视频整理'], added: '2026-12-18'
  },
  {
    zh: '爱丽丝女王', en: 'Queen Alice',
    pdf: 'rules/queen-alice.pdf', cover: 'covers/queen-alice.svg?v=3',
    players: [2, 4], pages: 18,
    tags: ['中英对照', '规则草案'], publisher: 'Combo Games', added: '2026-12-18'
  },
  {
    zh: '伽利略·伽利莱', en: 'Galileo Galilei',
    pdf: 'rules/galileo-galilei.html', cover: 'covers/galileo-galilei.svg?v=3',
    players: [1, 4],
    tags: ['单人模式'], publisher: 'Pink Troubadour', added: '2026-12-17'
  },
  {
    zh: '地下酒吧', en: 'Speakeasy',
    pdf: 'https://rule.zhibinai.cn/games/speakeasy.html#目录', cover: 'covers/speakeasy.svg?v=3',
    players: [1, 4], time: '每人约 45 分钟', by: '陈斌华',
    tags: ['工人放置', '单人模式', '外部链接'], publisher: 'Eagle-Gryphon Games', added: '2026-12-17'
  },
  {
    zh: '奥洛伊：布拉格天文钟', en: 'Orloj: The Prague Astronomical Clock',
    pdf: 'https://rule.zhibinai.cn/games/orloj.html', cover: 'covers/orloj-rooster.svg?v=3',
    players: [1, 4], time: '60–120 分钟', by: '陈斌华',
    tags: ['单人模式', '外部链接'], publisher: 'Perro Loko Games', added: '2026-12-17'
  },
  {
    zh: '原初觉醒：核心规则', en: 'Primal: The Awakening',
    pdf: 'rules/primal/04-core-rules.pdf', cover: 'covers/primal-core.svg?v=3',
    players: [1, 4], pages: 124,
    tags: ['中英对照', '单人模式', '含机译'], publisher: 'Reggie Games', added: '2026-12-17'
  },
  {
    zh: '原初觉醒与传奇：全套 17 册', en: 'Primal: The Awakening + Legends',
    pdf: 'rules/primal/index.html', cover: 'covers/primal-set.svg?v=3',
    tags: ['扩展', '含机译'], publisher: 'Reggie Games', added: '2026-12-17',
    also: '风暴之声 烈焰之声 大地之声 常见问题与勘误 荒野之心 浩劫山脉 羽翼 羽毛 寒冰 剧毒 毒液 噩梦 梦魇 沃尔提亚 冰封荒原 尼兹玛拉加 日落平原 水晶洞窟 洪泛荒野 无尽沼泽 戈尔达克斯 雷霆山脉 FAQ Heart of the Wild Mount Havoc Feather Ice Venom Nightmare Biome'
  },
  {
    zh: '亚历山大大图书馆', en: 'The Great Library',
    pdf: 'rules/the-great-library.pdf', cover: 'covers/the-great-library.svg?v=3',
    players: [1, 4], pages: 24,
    tags: ['中英对照', '工人放置'], publisher: 'Eagle-Gryphon Games', added: '2026-12-17'
  },
  {
    zh: '达尔文的旅程：火地岛', en: "Darwin's Journey: Fireland",
    pdf: 'rules/darwins-journey-fireland.pdf', cover: 'covers/darwins-journey-fireland.svg?v=3',
    players: [1, 4], pages: 15,
    tags: ['中英对照', '扩展', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-17'
  },
  {
    zh: '达尔文的旅程：大洋洲', en: "Darwin's Journey: Oceania",
    pdf: 'rules/darwins-journey-oceania.html', cover: 'covers/darwins-journey-oceania.svg?v=3',
    players: [1, 4],
    tags: ['扩展', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-17'
  },
  {
    zh: '布拉格天文钟', en: 'Orloj: The Prague Astronomical Clock',
    pdf: 'rules/orloj.pdf', cover: 'covers/orloj.svg?v=3',
    players: [1, 4], time: '60–120 分钟', age: '14+', pages: 24,
    tags: ['中英对照', '单人模式'], publisher: 'Perro Loko Games', added: '2026-12-16'
  },
  {
    zh: '达尔文的旅程', en: "Darwin's Journey",
    pdf: 'rules/darwins-journey.pdf', cover: 'covers/darwins-journey.svg?v=3',
    players: [1, 4], pages: 37,
    tags: ['中英对照', '工人放置', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-16'
  }
];
