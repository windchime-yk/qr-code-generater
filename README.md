# QR Code generater
デザインができるQRコード生成ツールがほしかった。  
現状はデザインできないけど、将来的にできるといい。

[SvelteKit](https://svelte.dev/docs/kit)と[Tailwind CSS](https://tailwindcss.com)で実装。  
QRコード生成APIは[QR server](https://github.com/windchime-yk/qr-server)を利用している。

## デプロイ
Cloudflare Workers（Static Assets）にデプロイしている。  
設定は [Cloudflare CLI（`cf`）](https://developers.cloudflare.com/cf/) の `cloudflare.config.ts` にある。

`main` ブランチへの push で Workers Builds が自動デプロイする。
Workers Builds の設定はビルドコマンド `pnpm run build`、デプロイコマンド `npx cf deploy --prebuilt`。
`main` 以外のブランチは `npx cf workers versions create --prebuilt` でバージョンのアップロードのみ行い、本番には反映しない。
