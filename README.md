<h1 align="center"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/icon-dark.svg"><img src=".github/brand/icon-light.svg" width="56" height="56" alt=""></picture><br>Frankie Guitar</h1>

<p align="center"><b>Find a chord, compare its voicings, and see where the notes sit on the fretboard.</b></p>

<p align="center">查找和弦，比较不同指型，查看音符在指板上的位置。</p>

<p align="center"><a href="https://guitar.songhai.site">Open app / 打开应用</a> · <a href="docs/guide.md">Guide / 指南</a> · <a href="https://github.com/SonghaiFan/frankie-guitar/issues">Issues</a></p>

<p align="center"><img src="docs/readme/assets/app-desktop.jpg" width="760" alt="Frankie Guitar — chord controls, voicings, and interactive fretboard"></p>

## One chord, several voicings / 同一和弦的不同指型

Explore chord voicings up and down the neck, hear every note, and link familiar CAGED shapes across the fretboard:

在整块指板上探索吉他和弦指型、随时试听音符，用 CAGED 形状连起每个把位：

- **Any chord & quality / 任意根音与和弦类型**：Pick roots, bass notes, and qualities—from triads to sevenths, suspended, and extended chords—with clear interval formulas (`1 - 3 - 5`, etc.). / 涵盖大小三和弦、七和弦、挂留与延伸和弦，支持低音转位并标注组成音程公式。
- **Listen as you browse / 边选边听**：Compare voicings across frets, strum the whole chord, or tap any note on the neck to hear recorded guitar samples by Mohammed Alkooheji. / 跨把位比较不同指型，一键扫弦试听，或轻点指板任意音符播放 Mohammed Alkooheji 的吉他单音录音。
- **Match your guitar & CAGED shapes / 贴合你的吉他与 CAGED 把位**：Switch tuning presets, place a capo on any fret, flip for left-handed play, toggle sharps/flats or intervals, overlay scale tones, and inspect matching C-A-G-E-D shapes along the neck. / 支持调弦预设、任意品位变调夹、左手指板镜像、升降号与音程切换、音阶叠加以及 CAGED 把位标注。

### Demo & Mobile / 动态演示与移动端

<table>
  <tr>
    <td width="68%"><img src="docs/readme/assets/demo.gif" alt="Switching between chord voicings on the fretboard"><br>Voicing switching demo / 指型切换演示</td>
    <td width="32%"><img src="docs/readme/assets/app-mobile.jpg" alt="Mobile chord controls and vertical fretboard view"><br>Mobile fretboard / 移动端指板</td>
  </tr>
</table>

[Recordings and licence / 录音来源与许可](public/audio/guitar/README.md)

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
- `docs/` — [Project guide](docs/guide.md) and README artwork.<br>`docs/` — [项目指南](docs/guide.md)与 README 素材。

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
<a href="https://github.com/SonghaiFan/frankie-dictionary"><picture data-monochrome="frankie-dictionary"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-dictionary.png" width="32" height="32" alt="Blue Dictionary" title="Blue Dictionary" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-mbti"><picture data-monochrome="frankie-mbti"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-mbti.png" width="32" height="32" alt="Frankie MBTI" title="Frankie MBTI" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-cards"><picture data-monochrome="frankie-cards"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-cards.png" width="32" height="32" alt="Frankie Cards" title="Frankie Cards" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-onitama"><picture data-monochrome="frankie-onitama"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-onitama.png" width="32" height="32" alt="Frankie Onitama" title="Frankie Onitama" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-owspace-api"><picture data-monochrome="frankie-owspace-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-owspace-api-badge.png" width="32" height="32" alt="OWSPACE Archive" title="OWSPACE Archive · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-poker"><picture data-monochrome="frankie-poker"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-poker.png" width="32" height="32" alt="Frankie Poker" title="Frankie Poker" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-werewolf"><picture data-monochrome="frankie-werewolf"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-werewolf.png" width="32" height="32" alt="Werewolf Local" title="Werewolf Local" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-guitar"><picture data-monochrome="frankie-guitar"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-guitar.png" width="32" height="32" alt="Frankie Guitar" title="Frankie Guitar" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-generative-art"><picture data-monochrome="frankie-generative-art"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-generative-art.png" width="32" height="32" alt="Frankie Generative Art Gallery" title="Frankie Generative Art Gallery" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-brain"><picture data-monochrome="frankie-brain"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-brain.png" width="32" height="32" alt="Frankie Brain" title="Frankie Brain" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-stocks"><picture data-monochrome="frankie-stocks"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-stocks.png" width="32" height="32" alt="Frankie Stocks" title="Frankie Stocks" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-tarot-api"><picture data-monochrome="frankie-tarot-api"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-tarot-api.png" width="32" height="32" alt="Frankie Tarot API" title="Frankie Tarot · API" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/frankie-goal"><picture data-monochrome="frankie-goal"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/frankie-goal.png" width="32" height="32" alt="Frankie Goal" title="Frankie Goal" /></picture></a>
</p>

<p align="center"><sub>Frankie series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/brand/signature-dark.svg"><img src=".github/brand/signature-light.svg" width="90" alt="Frankie"></picture></p>
