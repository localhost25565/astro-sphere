const GLOBAL_PRIVACY_CONTROL = {
  gpc: true,
  lastUpdate: new Date().toISOString().split("T")[0]
};

export const GET = async () => {
  return new Response(
    JSON.stringify(GLOBAL_PRIVACY_CONTROL),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=86400"
      }
    }
  );
};
