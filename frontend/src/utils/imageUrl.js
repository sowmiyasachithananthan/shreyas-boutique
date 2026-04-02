// Returns the correct image URL for:
// - full http(s) URLs
// - CRA local assets (e.g. "/static/media/..")
// - local filenames stored under public/images (e.g. "saree.jpg")
export function getProductImageUrl(image) {
  if (!image) return "https://placehold.co/400x500/e8e0d5/8b7355?text=No+Image";
  if (typeof image !== "string") return "https://placehold.co/400x500/e8e0d5/8b7355?text=No+Image";

  if (image.startsWith("http")) return image;
  if (image.startsWith("data:")) return image;

  // "/static/..." or "/images/..." should be used as-is
  if (image.startsWith("/")) return image;

  // Otherwise treat it as a filename from public/images
  return `/images/${image}`;
}
