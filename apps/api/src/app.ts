import { Hono } from 'hono';
import { HTTPException } from 'hono/http-exception';
import Qrcode from 'qrcode';

const app = new Hono();

type Extention = 'png' | 'svg';

const CONTENT_TYPE = {
  png: 'image/png',
  svg: 'image/svg+xml'
} as const satisfies Record<Extention, string>;

const isExtention = (type: string): type is Extention => Object.hasOwn(CONTENT_TYPE, type);

const generateQrcode = async (
  url: string,
  type: Extention,
  options: Omit<Qrcode.QRCodeRenderersOptions, 'type'>
) => {
  if (type === 'png') {
    // Buffer は Uint8Array を継承しているのでそのまま返せる。
    // 型上は SharedArrayBuffer の可能性が残り Hono の ctx.body() に渡せないが、
    // toBuffer() が返すのは通常の ArrayBuffer を持つ Buffer なので型だけ合わせる
    return (await Qrcode.toBuffer(url, { ...options, type })) as Uint8Array<ArrayBuffer>;
  }
  return await Qrcode.toString(url, { ...options, type });
};

app.get('/api', async (ctx) => {
  const { type = 'png', url, width, qrcolor = '000000ff', bgcolor = 'ffffffff' } = ctx.req.query();

  if (!url) {
    throw new HTTPException(400, {
      message: 'クエリパラメータに`url`を設定してください'
    });
  }

  if (!isExtention(type)) {
    throw new HTTPException(400, {
      message: '`type`でpngかsvgを設定してください'
    });
  }

  const qrcode = await generateQrcode(url, type, {
    width: Number(width),
    color: {
      dark: `#${qrcolor}`,
      light: `#${bgcolor}`
    }
  });

  return ctx.body(qrcode, 200, {
    'Content-Type': CONTENT_TYPE[type]
  });
});

app.all('*', () => {
  throw new HTTPException(404, {
    message: 'お探しのページは存在しません'
  });
});

app.onError((err, ctx) => {
  if (err instanceof HTTPException) {
    return ctx.json(
      {
        status: err.status,
        message: err.message
      },
      err.status
    );
  }

  return ctx.json(
    {
      status: 500,
      message: '不明なエラーが発生しました'
    },
    500
  );
});

export default app;
