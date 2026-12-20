# Field Brief

Bilingual source-linked briefings on [brief.rubindai.com](https://brief.rubindai.com): Robotics, World News, Markets and Urgent Alerts.

## Preview locally

Use Node.js 20+ and run `node start.mjs`, then open http://127.0.0.1:8080. The preview is read-only and reads the editions from this checkout. No cloud credentials or third-party dependencies are needed.

## Structure

- `briefs/<section>/<Sydney date>.json`: dated English and Simplified Chinese editions. A quiet alert check produces no file.
- `worker/`: routes, language strings and starter content, layout, theme, and live archive writer.
- `drizzle/`: ordered archive database migrations.
- `scripts/`: bundle, validate and test the Worker.

Run `bash scripts/build.sh && node scripts/validate-artifact.mjs && node scripts/test.mjs` before publishing changes.

## Publishing

GitHub records the public source and edition history. The live site runs on ChatGPT Sites. Code changes are tested and deployed to the existing Site; the GitHub remote is not a native Sites deployment trigger. New issues are committed here and then published to the live archive database so they appear without a code redeploy. Keep credentials, account data and private chat out of files and commit messages.
