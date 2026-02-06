const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

if (!STRAPI_URL) {
  throw new Error("Missing NEXT_PUBLIC_STRAPI_URL in .env.local");
}

type FetchOptions = RequestInit & {
  // Next.js caching controls (App Router)
  next?: { revalidate?: number; tags?: string[] };
};


export async function strapiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const res = await fetch(`${STRAPI_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Strapi request failed (${res.status}): ${text}`);
  }

  return res.json() as Promise<T>;
}

export function getStrapiMedia(url?: string | null) {
  if (!url) return null;
  if (url.startsWith("http")) return url;
  return `${STRAPI_URL}${url}`;
}
