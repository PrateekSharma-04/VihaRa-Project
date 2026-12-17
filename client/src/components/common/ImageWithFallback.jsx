import { useState } from "react";

const ImageWithFallback = ({
  src,
  alt,
  name,
  className = "",
  width,
  height,
  loading = "lazy",
}) => {
  const [failedSrc, setFailedSrc] = useState(null);
  const showFallback = !src || failedSrc === src;

  // Placeholder when the image is missing or broken
  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={width && height ? { aspectRatio: `${width} / ${height}` } : undefined}
        className={`flex items-center justify-center bg-brand/10 p-4 text-center font-serif text-lg text-brand ${className}`}
      >
        {name || alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
};

export default ImageWithFallback;
