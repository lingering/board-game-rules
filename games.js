/* 书架上的所有游戏。加一本新书：复制一段 { ... }，改好内容，放在最前面。
   Every game on the shelf. To add one, copy a { ... } block, edit it, and put it first.

   zh, en    names shown under the picture
   pdf       the file in rules/ ; leave '' to show the card as "coming soon"
   cover     a picture in covers/ (square works best) ; leave '' for a plain printed cover
   players   [fewest, most], or leave out
   time, age, pages, tags   optional                                                   */
const GAMES = [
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
