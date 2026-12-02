const CMS_BASE = process.env.NEXT_PUBLIC_CMS_API_URL || "http://localhost:4000/api/public";

export async function getCmsPage<T = Record<string, unknown>>(slug: string): Promise<T | null> {
  try {
    const res = await fetch(`${CMS_BASE}/pages/${slug}`, {
      cache: "no-store", // Hamesha fresh DB data layega, cache nahi karega
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.page?.content) return null;
    return typeof data.page.content === "string"
      ? (JSON.parse(data.page.content) as T)
      : (data.page.content as T);
  } catch {
    return null;
  }
}