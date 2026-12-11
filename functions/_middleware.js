// Temporary Enamad verification middleware.
const CODE = "59432054";
export async function onRequest({ request, next }) {
  const pathname = new URL(request.url).pathname;
  const isHome = pathname === "/" || pathname === "/index.html";
  const headers = new Headers(request.headers);
  if (isHome) {
    headers.delete("if-none-match");
    headers.delete("if-modified-since");
  }
  let response = await next(new Request(request, { headers }));
  if (isHome) console.log(JSON.stringify({ path: pathname, userAgent: request.headers.get("user-agent"), status: response.status }));
  const type = response.headers.get("content-type") || "";
  if (!isHome || response.status !== 200 || !type.includes("text/html")) return response;
  response = new HTMLRewriter()
    .on("head > title", { element(el) { el.remove(); } })
    .on('head > meta[name="enamad"]', { element(el) { el.remove(); } })
    .on("head", { element(el) { el.prepend(`<title>${CODE}</title><meta name="enamad" content="${CODE}" />`, { html: true }); } })
    .transform(response);
  const output = new Response(response.body, response);
  output.headers.set("cache-control", "no-store, no-cache, must-revalidate");
  output.headers.delete("etag");
  output.headers.delete("last-modified");
  return output;
}
