# Vendored Iconify pack

`simple-icons` is kept here so every machine (local dev, CI, Cloudflare Pages)
resolves it with `git clone && pnpm install` alone — no folder outside this
repository is needed.

| Folder | Package | Version |
| --- | --- | --- |
| `simple-icons/` | `@iconify-json/simple-icons` | 1.2.103 |

The folder is the published npm package unpacked verbatim (`package.json`,
`icons.json`, `info.json`, `index.*`, `README.md`); nothing in it is edited by hand.
`package.json` points at it with `link:vendor/iconify/simple-icons`, and
`pnpm install` symlinks `node_modules/@iconify-json/simple-icons` to this folder,
so bundlers, `esbuild` and `node --test` see an ordinary `@iconify-json/*` package.

`game-icons` is **not** vendored any more: only its `pc` glyph is used
(`src/data/skills.ts`), and it now lives as a single local icon in
`src/icons/pc.json` (6.4 MB of set data for one icon was not worth keeping).
Add icons under `src/icons/` as `*.svg`, or as Iconify single-icon `*.json`
(`{ "body": "<path …/>", "width": 512, "height": 512 }`), and reference them as
`local:<name>` (or just `<name>`).

## Updating the pack

1. `pnpm add -D @iconify-json/simple-icons@<version>` (or download the npm tarball and extract it).
2. Replace `vendor/iconify/simple-icons/` with the new unpacked package.
3. Point `package.json` back to `link:vendor/iconify/simple-icons` (and `-D` again) and run `pnpm install`.
4. `pnpm run build` and commit `vendor/`, `package.json`, `pnpm-lock.yaml`.

