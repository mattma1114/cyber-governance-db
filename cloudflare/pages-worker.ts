import { publicCaseHtml } from "../shared/public-case-html";

const backend = "https://cybergov-archive.netlify.app";
type Assets = { fetch(input: Request | URL): Promise<Response> };

export default {
  async fetch(request: Request, env: { ASSETS: Assets }): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/manus-storage/")) {
      const upstream = new URL(backend);
      upstream.pathname = url.pathname;
      upstream.search = url.search;
      const outgoing = new Request(upstream, request);
      outgoing.headers.delete("host");
      return fetch(outgoing, { redirect: "manual" });
    }

    const match = /^\/cases\/([1-9]\d*)\/?$/.exec(url.pathname);
    if (match && request.method === "GET") {
      const [template, data] = await Promise.all([
        env.ASSETS.fetch(new URL("/index.html", url)),
        fetch(backend + "/api/public/cases/" + match[1], { signal: AbortSignal.timeout(12000) }).catch(() => null),
      ]);
      if (!template.ok || !data?.ok) return template;
      const entry = await data.json().catch(() => null);
      if (entry?.id !== Number(match[1]) || typeof entry.reading?.text !== "string") return template;
      return new Response(publicCaseHtml(await template.text(), entry), {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
