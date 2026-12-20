# QR Code generater

デザインができるQRコード生成ツールがほしかった。  
現状はデザインできないけど、将来的にできるといい。

https://qr.whyk.dev/

## 構成

pnpm workspace のモノレポ。

| パス       | 内容                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| `apps/web` | [SvelteKit](https://svelte.dev/docs/kit) と [Tailwind CSS](https://tailwindcss.com) で作った画面             |
| `apps/api` | [Hono](https://hono.dev) と [node-qrcode](https://github.com/soldair/node-qrcode) で QR コードを生成する API |

API は `apps/web` から読み込まれ、画面と同じ Worker で `/api` として配信される。
API の仕様は [apps/api/README.md](apps/api/README.md) を参照。

## 開発

```sh
pnpm install
pnpm dev      # 画面と API をまとめて起動
pnpm check    # 型チェック
pnpm test     # テスト
pnpm lint     # Lint とフォーマットのチェック
```

PR と `main` への push では、変更があったアプリの CI（GitHub Actions）が走る。
`apps/web` は `apps/api` を読み込んでビルドするので、`apps/api` を変更すると両方の CI が走る。

## デプロイ

Cloudflare Workers（Static Assets）にデプロイしている。  
Worker の設定は [Cloudflare CLI（`cf`）](https://developers.cloudflare.com/cf/) の `apps/web/cloudflare.config.ts` にある。

`main` ブランチへの push で Workers Builds が自動デプロイする。Workers Builds の設定は次のとおり。

| 項目                            | 値                                                                                |
| ------------------------------- | --------------------------------------------------------------------------------- |
| ビルドコマンド                  | `pnpm run build`                                                                  |
| デプロイコマンド（`main`）      | `pnpm --filter @qr-code-generater/web exec cf deploy --prebuilt`                  |
| デプロイコマンド（`main` 以外） | `pnpm --filter @qr-code-generater/web exec cf workers versions create --prebuilt` |

`main` 以外のブランチはバージョンのアップロードのみ行い、本番には反映しない。
