# 心情音乐播放器 — YYC3-Mood-Based-Music-Player

![YYC³ Family Banner](public/yyc3-family.png)

![YYC³ Music Banner](public/yyc3-dong-music.png)

> **_YYC³_**（YanYuCloudCube™ · 注册商标）
> _言启象限 | 语枢未来_
> **_Words Initiate Quadrants, Language Serves as Core for Future_**
> _万象归元于云枢 | 深栈智启新纪元_
> **_All things converge in cloud pivot; Deep stacks ignite a new era of intelligence_**

**中文** | [English](#english)

[![CI](https://github.com/YYC-Cube/YYC3-Mood-Based-Music-Player/actions/workflows/ci.yml/badge.svg)](https://github.com/YYC-Cube/YYC3-Mood-Based-Music-Player/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tested with Vitest](https://img.shields.io/badge/tested_with-Vitest_5-729b1b?logo=vitest&logoColor=white)](tests/smoke.test.ts)
[![Contributing](https://img.shields.io/badge/contributions-welcome-orange)](CONTRIBUTING.md)
[![Code of Conduct](https://img.shields.io/badge/code_of_conduct-required-red)](CODE_OF_CONDUCT.md)
[![Security Policy](https://img.shields.io/badge/security-policy-blueviolet)](SECURITY.md)
[![Coverage](https://img.shields.io/badge/coverage-73%25-green)](./vitest.config.ts) <!-- yyc3:coverage-badge -->

心情驱动音乐播放器 UI：赛博霓虹风格的心情环（MoodRing）、心情过渡动效、正在播放、心情混合器与时间线。基于 React 19 + motion + Vite 8 + Tailwind CSS 4 的纯浏览器 UI 原型。Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

## 🌍 设计语言 · Design Language

**双语全局全维度覆盖 / Bilingual global coverage in all dimensions**

- 当前语种 / Current language：**中文 / Chinese**（默认显示 / default display）
- 副语种 / Secondary language：English
- 可安装 YYC³ 自研语言包 / Installable YYC³ self-developed i18n package：

```bash
npm i @yyc3/i18n-core
```

> @yyc3/i18n-core 是 YYC³（YanYuCloudCube）智能应用链中的国际化基础设施层，为整个生态提供多语言、AI翻译、MCP协议集成能力。它不仅是一个独立的 i18n 框架，更是 YYC³ 生态「五高五标五化五维」核心理念在国际化领域的具体落地。
>
> @yyc3/i18n-core is the i18n infrastructure layer of the YYC³ (YanYuCloudCube) intelligent application chain, providing multilingual support, AI translation and MCP protocol integration. It is not only an independent i18n framework, but also a concrete implementation of the YYC³ "Five-High, Five-Standard, Five-Transformation, Five-Dimension" core philosophy in the internationalization domain.

## 特性

- **五种心情模式**（`src/app/App.tsx`，384 行）：Euphoric / Zen Mode / Overdrive / Blue Circuit 等，各配专属渐变、辉光色与图标。
- **心情环选择器**（`MoodRing.tsx`）：径向心情选择与霓虹辉光。
- **动效系统**（`MoodTransition.tsx` + motion）：`AnimatePresence` 心情切换过渡、`NeonParticleSystem` 粒子、`HolographicOverlay` 全息覆盖层。
- **播放上下文**（`NowPlaying.tsx`，310 行）：正在播放面板与 `MoodMixer` 混音、`MoodTimeline` 时间线、`MoodAvatar` 形象。
- **视觉组件**：`FuturisticGrid`、`NeumorphicButton`、figma `ImageWithFallback`。
- **素材声明**（`src/app/Attributions.md`）：shadcn/ui（MIT）与 Unsplash 素材出处。

## 快速开始

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

## 架构

```mermaid
flowchart LR
    A["index.html → src/main.tsx 入口"] --> B["App 心情状态机"]
    B --> C["MoodRing 心情选择"]
    C --> D["MoodTransition 过渡动效"]
    B --> E["NowPlaying 播放面板"]
    E --> F["MoodMixer / MoodTimeline / MoodAvatar"]
    B --> G["NeonParticleSystem / HolographicOverlay 视觉层"]
```

| 模块 | 职责 |
| --- | --- |
| `index.html` | 挂载点（`#root`） |
| `src/main.tsx` | React 应用入口 |
| `src/app/App.tsx` | 心情数据与状态切换 |
| `src/app/components/MoodRing.tsx` 等 | 心情环、过渡、播放、混音等 12 组件（共 1657 行） |
| `src/app/Attributions.md` | 第三方素材许可声明 |
| `tests/smoke.test.ts` | 基线冒烟测试（挂载点与包名校验） |

## 安全与隐私

- 纯浏览器 UI 原型：无账号、无上传、无追踪与遥测，全部状态留在浏览器。
- 无真实音频流与用户数据收集；第三方素材（shadcn/ui、Unsplash）见 `src/app/Attributions.md`。

## 文档

<!-- yyc3:dev-docs -->
> 📘 开发者文档：[目录索引](./docs/yyc3-mood-based-music-player/README.md) · [架构说明](./docs/yyc3-mood-based-music-player/yyc3-mood-based-music-player-架构说明.md) · [快速开始与构建测试](./docs/yyc3-mood-based-music-player/yyc3-mood-based-music-player-快速开始-构建测试.md) · [发布运维与 FAQ](./docs/yyc3-mood-based-music-player/yyc3-mood-based-music-player-发布运维-FAQ.md) · [文档总索引](./docs/README.md)


| 文档 | 说明 |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | 贡献指南 |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | 社区行为准则 |
| [SECURITY.md](SECURITY.md) | 安全政策 |
| [docs/logs](docs/logs) | 会话日志 |

## 许可证

MIT — 见 [LICENSE](LICENSE)。

---

## English

A mood-driven music player UI: cyber-neon mood ring, mood transition animations, now-playing, mood mixer and timeline. A pure browser UI prototype built with React 19, motion, Vite 8 and Tailwind CSS 4. Developed by **YYC³ Team** · YYC³ (YanYuCloudCube™).

### Features

- **Five mood modes** (`src/app/App.tsx`, 384 lines): Euphoric / Zen Mode / Overdrive / Blue Circuit and more, each with dedicated gradients, glow colors and icons.
- **Mood ring selector** (`MoodRing.tsx`): radial mood selection with neon glow.
- **Motion system** (`MoodTransition.tsx` + motion): `AnimatePresence` mood transitions, `NeonParticleSystem` particles, `HolographicOverlay` holographic layer.
- **Playback context** (`NowPlaying.tsx`, 310 lines): now-playing panel with `MoodMixer`, `MoodTimeline` and `MoodAvatar`.
- **Visual components**: `FuturisticGrid`, `NeumorphicButton`, figma `ImageWithFallback`.
- **Attributions** (`src/app/Attributions.md`): shadcn/ui (MIT) and Unsplash asset credits.

### Quick Start

```bash
pnpm install
pnpm run dev
pnpm exec tsc --noEmit
pnpm run test
pnpm run build
```

### Architecture

```mermaid
flowchart LR
    A["index.html → src/main.tsx entry"] --> B["App mood state machine"]
    B --> C["MoodRing mood selection"]
    C --> D["MoodTransition transitions"]
    B --> E["NowPlaying panel"]
    E --> F["MoodMixer / MoodTimeline / MoodAvatar"]
    B --> G["NeonParticleSystem / HolographicOverlay visuals"]
```

### Security / Privacy

- Pure browser UI prototype: no accounts, no uploads, no tracking or telemetry — all state stays in the browser.
- No real audio streaming and no user data collection; third-party assets (shadcn/ui, Unsplash) are credited in `src/app/Attributions.md`.

### License

MIT — see [LICENSE](LICENSE).

---

<p align="center">
  <b>YYC³</b>（YanYuCloudCube™ · 注册商标）<br>
  言启象限 | 语枢未来<br>
  <i>Words Initiate Quadrants, Language Serves as Core for Future</i><br>
  万象归元于云枢 | 深栈智启新纪元<br>
  <i>All things converge in cloud pivot; Deep stacks ignite a new era of intelligence</i><br>
  <sub>© 2026 YanYuCloudCube™（YYC³）· <a href="mailto:admin@0379.email">admin@0379.email</a></sub>
</p>
