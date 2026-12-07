import { useState } from "react";
import Overlay from "./Overlay";
import IconButton from "./IconButton";
import Icon from "./Icon";
import Img from "./Img";
import PersonCard from "./PersonCard";
import { formatAdded } from "../../utils/photos";

const ACTION = "inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-[14px] font-medium md:h-9";
const LABEL = "font-mono text-[12px] font-medium uppercase text-mute";

export default function PhotoDetail({ photo, onClose }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [person, setPerson] = useState(null);

  const close = () => {
    setPerson(null);
    onClose();
  };

  const share = () => {
    navigator.clipboard.writeText(`${window.location.origin}/photos?id=${photo.id}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };

  const saveBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const download = async () => {
    if (downloading) return;
    setDownloading(true);
    const filename = photo.src.split("/").pop()?.split("?")[0] || `${photo.id}.jpg`;
    try {
      const res = await fetch(photo.src);
      const type = res.headers.get("content-type") || "";
      if (!res.ok || !type.startsWith("image/")) throw new Error("Fetch blocked");
      saveBlob(await res.blob(), filename);
    } catch {
      try {
        const img = new Image();
        img.crossOrigin = "anonymous";
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = `${photo.src}${photo.src.includes("?") ? "&" : "?"}_dl=${Date.now()}`;
        });
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        canvas.getContext("2d").drawImage(img, 0, 0);
        const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
        if (!blob) throw new Error("Canvas tainted");
        saveBlob(blob, filename.replace(/\.[^.]+$/, ".png"));
      } catch {
        window.open(photo.src, "_blank", "noreferrer");
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Overlay open={Boolean(photo)} onClose={close}>
      {photo && (
        <article className="flex max-h-[90svh] w-full max-w-[1760px] md:h-[88svh] flex-col overflow-hidden rounded-lg border border-hairline-strong bg-modal shadow-[0_8px_16px_-4px_rgba(0,0,0,0.5)] backdrop-blur-[24px] backdrop-saturate-150 md:flex-row">
          <div className="relative aspect-video w-full shrink-0 bg-canvas md:aspect-auto md:h-auto md:flex-1">
            <Img src={photo.src} seed={photo.id} alt={photo.title} className="absolute inset-0 h-full w-full object-contain" />
          </div>
          <div className="flex min-h-0 w-full flex-1 flex-col gap-5 overflow-y-auto p-5 md:w-96 md:flex-none md:shrink-0">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className={LABEL}>{photo.game}</p>
                <h2 className="mt-1 text-[24px] font-semibold leading-8 tracking-[-0.96px] text-ink">{photo.title}</h2>
              </div>
              <IconButton name="close" label="Close detail" onClick={close} />
            </div>
            <dl className="flex flex-col gap-4 text-[14px]">
              <div>
                <dt className={LABEL}>Added</dt>
                <dd className="mt-1 text-ink">
                  {formatAdded(photo.added)} · {photo.added}
                </dd>
              </div>
              {photo.players.length > 0 && (
                <div>
                  <dt className={LABEL}>Players</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {photo.players.map((player) => (
                      <button
                        key={player.id}
                        type="button"
                        aria-pressed={person?.id === player.id}
                        onClick={() => setPerson((prev) => (prev?.id === player.id ? null : player))}
                        className={`inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-hairline pl-1.5 pr-3 text-[14px] md:h-8 ${
                          person?.id === player.id ? "bg-hover text-ink" : "bg-canvas text-body hover:bg-hover hover:text-ink"
                        }`}
                      >
                        <Img
                          src={player.wallpaper}
                          seed={player.id}
                          alt={player.name}
                          className="aspect-square h-5 w-5 rounded-full border border-hairline object-cover"
                        />
                        <span>{player.name}</span>
                      </button>
                    ))}
                  </dd>
                  {person && (
                    <div className="mt-3">
                      <PersonCard key={person.id} person={person} detail onSelect={close} />
                    </div>
                  )}
                </div>
              )}
            </dl>
            <div className="mt-auto flex gap-2">
              <button
                type="button"
                onClick={download}
                disabled={downloading}
                className={`${ACTION} border-transparent bg-primary text-on-primary disabled:opacity-60`}
              >
                <Icon name="download" size={14} />
                {downloading ? "Downloading..." : "Download"}
              </button>
              <button type="button" onClick={share} className={`${ACTION} border-hairline bg-canvas text-ink hover:bg-hover`}>
                <Icon name="link" size={14} />
                {copied ? "Link copied" : "Share link"}
              </button>
            </div>
          </div>
        </article>
      )}
    </Overlay>
  );
}