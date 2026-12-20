# @qr-code-generater/api

[Hono](https://hono.dev) と [node-qrcode](https://github.com/soldair/node-qrcode) で QR コードを生成する API。  
`apps/web` から読み込まれ、`/api` として同じ Worker で配信される。

## エンドポイント

`GET /api`

| クエリ    | 既定値     | 内容                                |
| --------- | ---------- | ----------------------------------- |
| `url`     | （必須）   | QR コードにする文字列               |
| `type`    | `png`      | `png` か `svg`                      |
| `width`   |            | 画像の幅（px）                      |
| `qrcolor` | `000000ff` | QR コードの色（`#` なしの 16 進数） |
| `bgcolor` | `ffffffff` | 背景色（`#` なしの 16 進数）        |

エラー時は `{ "status": number, "message": string }` を返す。

## ローカルで単体起動

```sh
pnpm --filter @qr-code-generater/api dev
```
