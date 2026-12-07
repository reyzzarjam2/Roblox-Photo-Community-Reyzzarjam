import { useState } from "react";
import Img from "./Img";

export default function PhotoTile({ photo, className = "", style, onOpen, onBroken }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={onOpen}
      style={style}
      className={`group relative cursor-pointer overflow-hidden rounded-lg border border-hairline hover:border-hairline-strong ${className}`}
    >
      {!loaded && <span aria-hidden="true" className="absolute inset-0 animate-pulse bg-hover motion-reduce:animate-none" />}
      <Img
        src={photo.src}
        seed={photo.id}
        alt={photo.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onBroken={onBroken}
        className={`h-full w-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${loaded ? "opacity-100" : "opacity-0"}`}
      />
      <span className="absolute bottom-2 left-2 rounded-md border border-hairline bg-modal px-2 py-1 font-mono text-[12px] text-ink opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
        View detail
      </span>
    </button>
  );
}