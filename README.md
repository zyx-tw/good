<div align="center">

<h1>good</h1>

<p><strong>A digital 乖乖 at good.zyx.tw: the snack that engineers tape onto servers for luck.</strong></p>

[![CI](https://img.shields.io/github/actions/workflow/status/zyx-tw/good/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/zyx-tw/good/actions)
[![Live](https://img.shields.io/badge/live-good.zyx.tw-000000?style=flat-square)](https://good.zyx.tw)
[![License](https://img.shields.io/github/license/zyx-tw/good?style=flat-square)](LICENSE)

**English** | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md)

</div>

Taiwanese engineers tape a green bag of 乖乖 onto a server so it behaves. This page puts a 3D bag on screen for servers that have no shelf.

## Features

- **Show the bag**: a 3D model of the snack, lit and turning on the page.
- **Turn it**: drag to turn the model and scroll to zoom.
- **Load once**: the model file has its version in its name, so the browser caches it for a year.

## Quick start

Open [good.zyx.tw](https://good.zyx.tw).

To run it locally:

```sh
bun install
cp .env.example .env.local
bun run dev
```

The page opens at `http://localhost:3000`.

## Configuration

| Key | Sets | Default |
|-----|------|---------|
| `GOOD_BIND` | Address and port that the web container binds to | `127.0.0.1:3000` |
| `GOOD_VERSION` | Image tag that `compose.yaml` runs | `latest` |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | OTLP endpoint for traces and logs. Empty sends nothing | empty |

## How it works

```mermaid
flowchart LR
  A[Browser] --> B[Next.js page] --> C[three.js canvas]
  B --> D[/good-v2.glb/]
```

One Next.js page draws the model with React Three Fiber. The model is a static file in `public/`. There is no database and no secret.

## For AI agents

Facts for coding agents and LLM tools. The rules for changing the code are in [AGENTS.md](AGENTS.md).

- **Summary**: Next.js page that shows a 3D model of a 乖乖 snack bag with three.js.
- **Type**: web
- **Interfaces**: HTTP `https://good.zyx.tw`
- **Install**: `bun install`
- **Run**: `bun run dev`
- **Verify**: `curl -s -o /dev/null -w '%{http_code}\n' http://localhost:3000/` prints `200`
- **Config**: `GOOD_BIND`, `GOOD_VERSION`, `OTEL_EXPORTER_OTLP_ENDPOINT`, `OTEL_EXPORTER_OTLP_HEADERS`, `OTEL_SERVICE_NAME`
- **Secrets**: the OTLP headers, in `.env` on the host
- **Limits**: the page needs WebGL.

## Development

```sh
git clone https://github.com/zyx-tw/good && cd good
bun install
bun run typecheck && bun run lint && bun run format:check
```

CI runs the typecheck, lint and Prettier, builds the image and smoke-tests it. A merge to main deploys the image.

## License

[MIT](LICENSE)
