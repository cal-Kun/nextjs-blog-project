export async function apiFetch(
  path: string,
  options: RequestInit = {}
): Promise<Response> {
  const url = path.startsWith("/") ? path : `/${path}`;

  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`❌ API Error ${res.status}: ${url}`);
      throw new Error(`API Error ${res.status}`);
    }

    return res.json();
  } catch (err) {
    console.error("❌ Fetch failed:", err);
    throw err;
  }
}
