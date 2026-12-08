export function getSafeUrl(url: string | null | undefined): string{
  if (!url) return "#";
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString() : "#";
  } catch {
    return "#";
  }
}