export async function GET() {
  return Response.json({
    status: "ok",
    service: "vanguard-cms",
    timestamp: new Date().toISOString(),
    version: "1.0.0",
  });
}
