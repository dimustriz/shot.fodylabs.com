// Proxies the Paddle webhook from shot.fodylabs.com to the license worker.
// Paddle calls POST https://shot.fodylabs.com/webhooks/paddle — we forward the
// body and headers (incl. Paddle-Signature) unchanged to pay.shot.fodylabs.com.
export const onRequestPost = async (context: any) => {
  const body = await context.request.text();
  const upstream = await fetch('https://pay.shot.fodylabs.com/webhooks/paddle', {
    method: 'POST',
    headers: context.request.headers,
    body,
  });
  return new Response(upstream.body, { status: upstream.status, headers: upstream.headers });
};
