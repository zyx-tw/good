<!-- 翻译自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章节，英文版更新时一起改。 -->

<div align="center">

<h1>good</h1>

<p><strong>good.zyx.tw 的数字乖乖：工程师贴在服务器上求平安的零食。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/good/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/good/actions)
[![Live](https://img.shields.io/badge/live-good.zyx.tw-000000?style=flat-square)](https://good.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/good?style=flat-square)](LICENSE)

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文**

</div>

台湾工程师会在服务器上贴一包绿色乖乖，让它乖乖运作。这个页面在屏幕上放一包 3D 乖乖，给没有地方贴的服务器。

## 功能

- **显示乖乖**：页面上有一包打光、会转动的 3D 乖乖。
- **转动模型**：拖曳可以转动，滚轮可以缩放。
- **只下载一次**：模型文件名带版本，浏览器缓存一年。

## 快速开始

打开 [good.zyx.tw](https://good.zyx.tw)。

在本机运行：

```sh
bun install
cp .env.example .env.local
bun run dev
```

页面开在 `http://localhost:3000`。

## 设置

| 参数 | 作用 | 预设 |
|------|------|------|
| `GOOD_BIND` | web 容器绑定的地址与 port | `127.0.0.1:3000` |
| `GOOD_VERSION` | `compose.yaml` 运行的映像 tag | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | traces 与 logs 的 OTLP 端点，留空就不送 | 空 |

## 运作方式

```mermaid
flowchart LR
  A[Browser] --> B[Next.js page] --> C[three.js canvas]
  B --> D[/good-v2.glb/]
```

一个 Next.js 页面用 React Three Fiber 画模型。模型是 `public/` 里的静态档。没有数据库，也没有机密。

## 其他

给 AI agent 的结构化信息与开发说明在[英文版](README.md#for-ai-agents)。

## 授权

[MIT](LICENSE)
