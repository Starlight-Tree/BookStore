// BookStore の公開の入口。Cloud Run（Laravel）へ転送するだけの Worker。
// Laravel は TrustProxies で X-Forwarded-Host を信頼しているので、公開側のホスト名をここで渡せば、
// CSS・JS・リンク・リダイレクトの URL が workers.dev 側のホスト名で作られる。

const ORIGIN = "https://bookstore-mdvhutkdtq-an.a.run.app";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, ORIGIN);
    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", url.host);
    return fetch(target, {
      method: request.method,
      headers,
      body: request.body,
      // Laravel のリダイレクトは、そのままブラウザーへ返す（Worker の中で追いかけない）。
      redirect: "manual",
    });
  },
};
