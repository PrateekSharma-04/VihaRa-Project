// Every bundled picture, by file name without the extension
const files = import.meta.glob("../assets/Images/*.{webp,png,jpg,jpeg,avif}", {
  eager: true,
  import: "default",
});

const images = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split("/").pop().replace(/\.\w+$/, ""), url])
);

// Image key from the API -> file URL. Full web addresses are used as they are.
export const imageUrl = (key) => {
  if (!key) return null;
  if (key.startsWith("http")) return key;
  return images[key] || null;
};
