# Field Brief on Cloudflare Workers

This branch prepares a staging copy only. It does not change public DNS, the current ChatGPT Site, or the briefing schedules.

## Local checks

Run from the repository root with Node.js 22 or later:

```sh
bash scripts/build.sh && node scripts/validate-artifact.mjs && node scripts/test.mjs
node cloudflare/build.mjs && node cloudflare/test.mjs
```

The second build compiles the public JSON under `briefs/` into the Worker bundle. It requires no D1 binding, API token, or ChatGPT Sites runtime. The public site does not expose the archive writer.

## Stage after account authorization

1. In [Cloudflare Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages), connect GitHub and select **only Rubindai/Brief**. Import the repository into a Worker named **field-brief-rubindai**, or change the Wrangler `name` to match the intended Worker.
2. Set the production branch for this temporary Worker to **cloudflare-staging**. Use the repository root, build command `node cloudflare/build.mjs && node cloudflare/test.mjs`, and deploy command `npx wrangler deploy`. For a first import, check the build settings before deploying; the Worker entry imports generated archive data.
3. On the assigned `workers.dev` address, verify Robotics, World News, Markets, and Alerts; English, 简体中文, and Both; search, source/demo links, mobile behavior, and a second deployment from a real GitHub update.
4. Compare the Cloudflare rendering with the public site and verify that every live public edition is represented in GitHub. Keep the existing site and its domain untouched until cutover is authorized.

## Cutover checklist (not part of staging)

- Bring the migration changes onto `main` without overwriting new briefing files. Point the verified Worker integration to `main` and verify one more deploy from it. Ordinary briefing commits then publish by rebuilding the archive.
- Record the current DNS routing and keep the old ChatGPT Site online. With owner approval, replace only the routing for `brief.rubindai.com` with a [Worker Custom Domain](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/). Do not alter other records.
- Verify HTTPS and content from the custom hostname. Switch the briefing automations to GitHub-only archive publication only after that verification. If cutover fails, restore the original hostname routing and keep the existing automations unchanged.

Reference: [Cloudflare Workers Builds configuration](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).
