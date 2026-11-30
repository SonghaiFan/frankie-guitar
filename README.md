<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/icon-dark.svg"><img src=".github/brand/icon-light.svg" width="56" height="56" alt=""></picture><br>Frankie Guitar</h1>

<p align="center"><b>Find a chord, compare its voicings, and see where the notes sit on the fretboard.</b></p>

<p align="center">查找和弦，比较不同指型，查看音符在指板上的位置。</p>

<p align="center"><a href="https://songhaifan.github.io/frankie-guitar/">Introduction / 项目介绍</a> · <a href="https://timber-chord-finder.vercel.app">Open app / 打开应用</a> · <a href="https://github.com/SonghaiFan/frankie-guitar/issues">Issues</a></p>

<p align="center"><img src="docs/readme/assets/current-mobile.png" width="320" alt="Frankie Guitar — actual application interface"></p>

## Quick Start / 本地运行

Requires Node.js and npm. No environment variables or API keys are needed.

需要 Node.js 与 npm，无需配置环境变量或 API key。

```sh
git clone https://github.com/SonghaiFan/frankie-guitar.git
cd frankie-guitar
npm ci
npm run dev
```

Open the local URL printed by Vite.

打开 Vite 输出的本地地址即可访问。

## Architecture & Structure / 技术栈与目录结构

Built with React, TypeScript, Vite, and the Web Audio API for client-side chord search, fretboard visualization, and synthesized playback.

采用 React、TypeScript、Vite 与 Web Audio API 构建，在浏览器端完成和弦搜索、指板绘制与音频合成。

- `components/` — Fretboard, chord controls, horizontal wheel roller, and wood-grain UI components.<br>`components/` — 指板、和弦控件、横向滚轮与木纹界面组件。
- `utils/` — Chord voicing search (`chordEngine.ts`) and Web Audio synthesis (`audioEngine.ts`).<br>`utils/` — 和弦指型搜索（`chordEngine.ts`）与 Web Audio 音频合成（`audioEngine.ts`）。
- `App.tsx`, `constants.ts`, `types.ts` — Application state, tunings, scale/chord definitions, and shared TypeScript types.<br>`App.tsx`、`constants.ts`、`types.ts` — 应用状态、调弦与音阶/和弦定义及共享类型。
- `public/` — Static icons, lockups, and web app manifest.<br>`public/` — 静态图标、品牌图形与 Web Manifest。
- `docs/` & `site/` — [Project guide](docs/guide.md), README artwork, and the standalone GitHub Pages generator.<br>`docs/` 与 `site/` — [项目指南](docs/guide.md)、README 素材以及独立的 GitHub Pages 生成脚本。

## Development & Testing / 开发与测试

| Command / 命令 | Script / 实际脚本 | Description / 说明 |
| --- | --- | --- |
| `npm run dev` | `vite` | Start the local Vite development server / 启动本地开发服务器 |
| `npm run build` | `vite build` | Build the production bundle into `dist/` / 构建生产包到 `dist/` |
| `npm run preview` | `vite preview` | Preview the production build locally / 本地预览生产构建结果 |

## Contributing / 参与贡献

1. Fork this repository and create a feature or fix branch from `main`.<br>Fork 本仓库并从 `main` 创建功能或修复分支。
2. Keep changes focused and verify them with `npm run build` before opening a pull request.<br>保持改动聚焦，提交 PR 前使用 `npm run build` 验证构建通过。
3. Open a pull request describing the motivation, behavior changes, and any relevant screenshots.<br>发起 Pull Request，说明改动背景、行为变化以及必要的界面截图。

## License / 许可证

Original code is licensed under the [MIT License](LICENSE). Third-party assets retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

原创代码采用 [MIT 许可证](LICENSE)。第三方素材保留各自许可，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/frankie-dictionary"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary.svg" width="32" height="32" alt="Blue Dictionary" title="Blue Dictionary" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-mbti"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti.svg" width="32" height="32" alt="Frankie MBTI" title="Frankie MBTI" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-cards"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards.svg" width="32" height="32" alt="Frankie Cards" title="Frankie Cards" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-onitama"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama.svg" width="32" height="32" alt="Frankie Onitama" title="Frankie Onitama" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot.svg" width="32" height="32" alt="Frankie Tarot" title="Frankie Tarot" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-owspace-api"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge.svg" width="32" height="32" alt="OWSPACE Archive" title="OWSPACE Archive · API" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-poker"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker.svg" width="32" height="32" alt="Frankie Poker" title="Frankie Poker" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-werewolf"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf.svg" width="32" height="32" alt="Werewolf Local" title="Werewolf Local" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-guitar"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar.svg" width="32" height="32" alt="Frankie Guitar" title="Frankie Guitar" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-generative-art"><picture data-monochrome="frankie-generative-art"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art-dark.svg"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art.svg" width="32" height="32" alt="Frankie Generative Art Gallery" title="Frankie Generative Art Gallery" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-brain"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain.svg" width="32" height="32" alt="Frankie Brain" title="Frankie Brain" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-list"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-list.svg" width="32" height="32" alt="Frank’s Life List" title="Frank’s Life List" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-stocks"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks.svg" width="32" height="32" alt="Frankie Stocks" title="Frankie Stocks" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot-api"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api.svg" width="32" height="32" alt="Frankie Tarot API" title="Frankie Tarot · API" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-goal"><picture data-monochrome="frankie-goal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal-dark.svg"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal.svg" width="32" height="32" alt="Frankie Goal" title="Frankie Goal" /></picture></a>
</p>

<p align="center"><sub>Frankie series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/signature-dark.svg"><img src=".github/brand/signature-light.svg" width="90" alt="Frankie"></picture></p>
