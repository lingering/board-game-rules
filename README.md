# Board Game Rules Books 桌游规则书

A shelf of board game rulebooks. Click a picture or a name to open the rules.

## 添加一本新规则书 / Add a game

1. Put the PDF in `rules/`. Use a short English file name with no spaces, such as `my-game.pdf`.
   A single-file web page (`my-game.html`) works too; put its path in `pdf` the same way.
   To link to rules on another site, put the full `https://` address in `pdf` and the translator in `by`.
   GitHub's website accepts files up to 25 MB; `git push` accepts up to 100 MB.
2. Optional: put a square picture in `covers/`. A photo you took of the game is ideal.
3. Open `games.js`, copy one `{ ... }` block, change the names and file paths, and save.

Leave `cover` as `''` for a plain printed cover. Leave `pdf` as `''` to show "即将上架" (coming soon).

## Before you publish a rulebook

The original rules, art and translations of them belong to the games' publishers. Ask the publisher first; many are glad to have a fan translation.
