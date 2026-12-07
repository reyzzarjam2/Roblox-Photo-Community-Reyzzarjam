import { useEffect, useRef } from "react";

export default function Img({ seed, alt = "", onBroken, ...props }) {
  const ref = useRef(null);

  const fail = () => {
    if (onBroken) {
      onBroken();
      return;
    }
    const img = ref.current;
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/1280/720`;
  };

  useEffect(() => {
    const img = ref.current;
    if (onBroken && img.complete && img.currentSrc && img.naturalWidth === 0) onBroken();
  });

  return <img ref={ref} alt={alt} onError={fail} {...props} />;
}