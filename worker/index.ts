import { env } from "cloudflare:workers";

// Files in the site are served first. Everything else comes here.
export default {
  async fetch(request: Request): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/hello" && request.method === "GET") {
      return Response.json({
        message: `Hello from ${env.APP_NAME}`,
        country: request.cf?.country ?? null,
        time: new Date().toISOString(),
      });
    }

    return Response.json({ error: "Not found" }, { status: 404 });
  },
};
