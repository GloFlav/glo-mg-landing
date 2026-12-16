const products = new Map([
  ["guil.glo.mg", "/guil/"],
  ["maoutou.glo.mg", "/maoutou/"],
  ["aia.glo.mg", "/aia/"],
  ["gasymind.glo.mg", "/gasymind/"],
  ["pensily-animation.glo.mg", "/pensily-animation/"],
]);

export function onRequest(context) {
  const url = new URL(context.request.url);
  const path = products.get(url.hostname);
  if (!path) return context.next();

  if (url.pathname === "/robots.txt") {
    return new Response(`User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml\n`, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  if (url.pathname === "/sitemap.xml") {
    return new Response(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url.origin}/</loc></url></urlset>\n`,
      { headers: { "Content-Type": "application/xml; charset=utf-8" } },
    );
  }

  if (url.pathname !== "/") return context.next();
  url.pathname = path;
  return context.env.ASSETS.fetch(new Request(url, context.request));
}
