/**
 * AWWTIST — Next.js API Route Proxy
 * Proxies generation requests to the FastAPI backend.
 * Keeps the backend URL hidden from the browser (server-side only).
 */

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:8000";

    const res = await fetch(`${backendUrl}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({
        error: "proxy_error",
        message: `Backend returned ${res.status}`,
      }));
      return Response.json(errorData, { status: res.status });
    }

    const data = await res.json();
    return Response.json(data);
  } catch (error) {
    console.error("Proxy error:", error);
    return Response.json(
      {
        error: "proxy_error",
        message: "Failed to connect to backend service",
      },
      { status: 502 }
    );
  }
}
