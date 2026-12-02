// Catch-all Pages Function: proxies the FodyShot license backend (worker) under
// shot.fodylabs.com, so the app talks to a single domain. Everything else serves
// the static site (Astro).
const TARGET = 'https://pay.shot.fodylabs.com';

export const onRequest = async (context: any) => {
  const url = new URL(context.request.url);
  const p = url.pathname;

  if (p === '/buy' || p === '/webhooks/paddle' || p.startsWith('/api/')) {
    const body = ['POST', 'PUT', 'PATCH'].includes(context.request.method)
      ? await context.request.text()
      : undefined;
    const upstream = await fetch(TARGET + url.pathname + url.search, {
      method: context.request.method,
      headers: context.request.headers,
      body,
    });
    return new Response(upstream.body, { status: upstream.status, headers: upstream.headers });
  }

  return context.next();
};
