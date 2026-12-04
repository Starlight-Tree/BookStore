// BookStore の公開の入口。Cloud Run（Laravel）へ転送するだけの Worker。
// Laravel は TrustProxies で X-Forwarded-Host を信頼しているので、公開側のホスト名をここで渡せば、
// CSS・JS・リンク・リダイレクトの URL が workers.dev 側のホスト名で作られる。
// ただし Apache のディレクトリ末尾スラッシュ補正（/store → /store/）など、Laravel を通らない
// リダイレクトは Cloud Run のホスト名で返るので、Location をここで公開側のホスト名へ書き換える。

const ORIGIN = "https://bookstore-mdvhutkdtq-an.a.run.app";
const ORIGIN_HOST = new URL(ORIGIN).host;

// Location が Cloud Run のホスト名の絶対 URL なら、公開側のホスト名（https）に直す。
// 相対 URL・別のホストへの URL は、そのまま返す。
function publicLocation(location, publicUrl) {
  let loc;
  try {
    loc = new URL(location);
  } catch {
    return location;
  }
  if (loc.host !== ORIGIN_HOST) return location;
  loc.protocol = publicUrl.protocol;
  loc.host = publicUrl.host;
  return loc.toString();
}

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, ORIGIN);
    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", url.host);
    const res = await fetch(target, {
      method: request.method,
      headers,
      body: request.body,
      // Laravel のリダイレクトは、そのままブラウザーへ返す（Worker の中で追いかけない）。
      redirect: "manual",
    });
    const location = res.headers.get("Location");
    if (!location) return res;
    const fixed = publicLocation(location, url);
    if (fixed === location) return res;
    const out = new Headers(res.headers);
    out.set("Location", fixed);
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: out });
  },
};
