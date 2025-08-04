import { CHROME_PRIVACY_PRESERVING_PREFETCH_PROXY, GOOGLE_PREFETCH_PROXY_EAP_FRACTION } from "astro:env/server";

const TRAFFIC_ADVICE = {
  false: [
    {
      user_agent: "prefetch-proxy",
      disallow: true
    }
  ],
  true: [
    {
      user_agent: "prefetch-proxy",
      google_prefetch_proxy_eap: {
        fraction: GOOGLE_PREFETCH_PROXY_EAP_FRACTION
      }
    }
  ]
};

export const GET = async () => {
  return new Response(
    JSON.stringify(TRAFFIC_ADVICE[CHROME_PRIVACY_PRESERVING_PREFETCH_PROXY]),
    {
      status: 200,
      headers: { "Content-Type": "application/trafficadvice+json" }
    }
  );
};
