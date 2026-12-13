const products = {
  "guil.glo.mg": "/guil/",
  "maoutou.glo.mg": "/maoutou/",
  "aia.glo.mg": "/aia/",
  "gasymind.glo.mg": "/gasymind/",
};

export function onRequest(context) {
  const url = new URL(context.request.url);
  const path = products[url.hostname];
  if (url.pathname !== "/" || !path) return context.next();

  url.pathname = path;
  return context.env.ASSETS.fetch(new Request(url, context.request));
}
