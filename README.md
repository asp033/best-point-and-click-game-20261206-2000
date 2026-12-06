# 灯塔守夜人 · The Lighthouse Keeper's Last Night

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/asp033/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/asp033/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

参赛作品：[best-point-and-click-game-20261206-2000](https://make.fun/bounty/best-point-and-click-game-20261206-2000)（make.fun 赏金赛，奖金 $100，前 50 名分奖）。

一款原创单场景点击冒险游戏：黄昏海边，雾墙正从西边压过来，灯塔必须在雾到之前亮起来。你是年轻的点灯人，守夜人老莫在小屋门口等你。

## 玩法

- **点一点，走过去**：点击场景里的东西，点灯人会走过去再使用它。鼠标悬停时热点会发光、显示名字；光标会告诉你什么能点。
- **谜题链（跟着故事走，不靠乱试）**：
  1. 用**油壶**给门口的**油灯**加油，再点亮它；
  2. 用**黄铜钥匙**打开上了锁的**海箱**，拿到里面的**航海日志**；
  3. 把日志交给**老莫**——那是他丢了三十年的东西；
  4. 拉下灯塔脚下的**拉杆**，点亮灯塔，雾夜得救。
- **老莫记得你做过什么**：他的台词会随着你的进度变化；望远镜里能看到雾墙逼近。
- **键盘**：`Tab` 循环热点，`Esc` 关闭对话框，完成之后点任意处再玩一次。

## 操作

- 鼠标：悬停查看热点，点击物品栏选中物品，再点击场景里的东西来使用。
- 键盘：`Tab` 切换热点，`Esc` 关闭，`Enter` / `空格` 继续。

## 技术

- 纯静态文件，`game/index.html` 在桌面 Chrome 打开即玩，零网络请求；全部美术由 Canvas 程序化绘制，音效由 WebAudio 合成。
- 结构：`src/config.js`（常量与色板）、`src/scene.js`（黄昏场景）、`src/characters.js`（老莫与点灯人）、`src/hotspots.js`（热点与谜题链）、`src/dialogue.js`（对话与记忆）、`src/inventory.js`（物品栏）、`src/audio.js`（合成音效）、`src/input.js`（鼠标与键盘）、`src/main.js`（循环与状态机）、`src/shots.js`（截图场景）。
- 截图用 `?shot=cover|light|chest|complete` 预置真实游戏状态。

## 本地运行

```sh
node serve.mjs   # 或 python3 -m http.server
```

打开 http://localhost:8080 ，即玩。

## 递交

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` 把 `game/` 与 `screenshots/` 复制到 `/output`，并用 `vendor/makefun-game.ts` 的 `buildDossier` 写出 `/output/dossier.json`。两次运行输出字节完全相同。
