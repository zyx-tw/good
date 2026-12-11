<!-- 翻譯自 README.md(2026-12-11 版)。只翻 "For AI agents" 以上的章節，英文版更新時一起改。 -->

<div align="center">

<h1>good</h1>

<p><strong>good.zyx.tw 的數位乖乖：工程師貼在伺服器上求平安的零食。</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/good/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/good/actions)
[![Live](https://img.shields.io/badge/live-good.zyx.tw-000000?style=flat-square)](https://good.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/good?style=flat-square)](LICENSE)

[English](README.md) | **繁體中文** | [简体中文](README.zh-CN.md)

</div>

台灣工程師會在伺服器上貼一包綠色乖乖，讓它乖乖運作。這個頁面在螢幕上放一包 3D 乖乖，給沒有地方貼的伺服器。

## 功能

- **顯示乖乖**：頁面上有一包打光、會轉動的 3D 乖乖。
- **轉動模型**：拖曳可以轉動，滾輪可以縮放。
- **只下載一次**：模型檔名帶版本，瀏覽器快取一年。

## 快速開始

打開 [good.zyx.tw](https://good.zyx.tw)。

在本機執行：

```sh
bun install
cp .env.example .env.local
bun run dev
```

頁面開在 `http://localhost:3000`。

## 設定

| 參數 | 作用 | 預設 |
|------|------|------|
| `GOOD_BIND` | web 容器綁定的位址與 port | `127.0.0.1:3000` |
| `GOOD_VERSION` | `compose.yaml` 執行的映像 tag | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | traces 與 logs 的 OTLP 端點，留空就不送 | 空 |

## 運作方式

```mermaid
flowchart LR
  A[Browser] --> B[Next.js page] --> C[three.js canvas]
  B --> D[/good-v2.glb/]
```

一個 Next.js 頁面用 React Three Fiber 畫模型。模型是 `public/` 裡的靜態檔。沒有資料庫，也沒有機密。

## 其他

給 AI agent 的結構化資訊與開發說明在[英文版](README.md#for-ai-agents)。

## 授權

[MIT](LICENSE)
