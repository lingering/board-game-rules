/* 书架上的所有游戏。加一本新书：复制一段 { ... }，改好内容，放在最前面。
   Every game on the shelf. To add one, copy a { ... } block, edit it, and put it first.

   zh, en    names shown under the picture
   pdf       the file in rules/ (a .pdf or a .html page), or a full https:// link to another site ; leave '' to show the card as "coming soon"
   cover     a picture in covers/ (square works best) ; leave '' for a plain printed cover
   players   [fewest, most], or leave out
   by        the translator, if it isn't you
   time, age, pages, tags   optional                                                   */
const GAMES = [
  {
    zh: '地下酒吧', en: 'Speakeasy',
    pdf: 'https://rule.zhibinai.cn/games/speakeasy.html#目录', cover: 'covers/speakeasy.svg',
    players: [1, 4], time: '每人约 45 分钟', by: '陈斌华',
    tags: ['工人放置', '单人模式', '外部链接'], publisher: 'Eagle-Gryphon Games', added: '2026-12-17'
  },
  {
    zh: '奥洛伊：布拉格天文钟', en: 'Orloj: The Prague Astronomical Clock',
    pdf: 'https://rule.zhibinai.cn/games/orloj.html', cover: 'covers/orloj-rooster.svg',
    players: [1, 4], time: '60–120 分钟', by: '陈斌华',
    tags: ['单人模式', '外部链接'], publisher: 'Perro Loko Games', added: '2026-12-17'
  },
  {
    zh: '亚历山大大图书馆', en: 'The Great Library',
    pdf: 'rules/the-great-library.pdf', cover: 'covers/the-great-library.svg',
    players: [1, 4], pages: 24,
    tags: ['中英对照', '工人放置'], publisher: 'Eagle-Gryphon Games', added: '2026-12-17'
  },
  {
    zh: '达尔文的旅程：火地岛', en: "Darwin's Journey: Fireland",
    pdf: 'rules/darwins-journey-fireland.pdf', cover: 'covers/darwins-journey-fireland.svg',
    players: [1, 4], pages: 15,
    tags: ['中英对照', '扩展', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-17'
  },
  {
    zh: '达尔文的旅程：大洋洲', en: "Darwin's Journey: Oceania",
    pdf: 'rules/darwins-journey-oceania.html', cover: 'covers/darwins-journey-oceania.svg',
    players: [1, 4],
    tags: ['扩展', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-17'
  },
  {
    zh: '布拉格天文钟', en: 'Orloj: The Prague Astronomical Clock',
    pdf: 'rules/orloj.pdf', cover: 'covers/orloj.svg',
    players: [1, 4], time: '60–120 分钟', age: '14+', pages: 24,
    tags: ['中英对照', '单人模式'], publisher: 'Perro Loko Games', added: '2026-12-16'
  },
  {
    zh: '达尔文的旅程', en: "Darwin's Journey",
    pdf: 'rules/darwins-journey.pdf', cover: 'covers/darwins-journey.svg',
    players: [1, 4], pages: 37,
    tags: ['中英对照', '工人放置', '单人模式'], publisher: 'ThunderGryph Games', added: '2026-12-16'
  }
];
