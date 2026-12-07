import { useEffect, useRef, useState } from "react";
import Page from "../components/ui/Page";
import Icon from "../components/ui/Icon";
import { BUTTON } from "../utils/styles";

const MAX_BYTES = 10 * 1024 * 1024;
const MAX_FILES = 10;
const IMAGE_URL = /^https?:\/\/\S+\.(?:jpe?g|png|gif|webp|avif|bmp)(?:\?\S*)?$/i;
const CHUNK = 5;
const SEND_LIMIT = 4 * 1024 * 1024;
const FIELD = "h-10 w-full rounded-md border border-hairline bg-canvas px-3 text-[14px] text-ink outline-none placeholder:text-mute focus:border-hairline-strong";

const fit = async (file) => {
  if (file.size <= SEND_LIMIT) return file;
  const bitmap = await createImageBitmap(file);
  let scale = 1;
  let blob;
  do {
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
    scale *= 0.8;
  } while (blob.size > SEND_LIMIT);
  return new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" });
};

export default function Request() {
  const input = useRef(null);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [files, setFiles] = useState([]);
  const [over, setOver] = useState(false);
  const [links, setLinks] = useState([]);
  const [draft, setDraft] = useState("");
  const [captcha, setCaptcha] = useState({ token: "", image: "" });
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState({ type: "idle", text: "" });
  const busy = state.type === "busy";
  const ready = Boolean(name.trim() && username.trim() && files.length);
  const canSend = ready && answer.trim().length === 5 && Boolean(captcha.token);

  const loadCaptcha = async () => {
    setAnswer("");
    try {
      const res = await fetch("/api/captcha", { cache: "no-store" });
      if (!res.ok) throw new Error();
      setCaptcha(await res.json());
    } catch {
      setCaptcha({ token: "", image: "" });
      setState({ type: "error", text: "Captcha failed to load. Press New code to retry." });
    }
  };

  useEffect(() => {
    if (ready) loadCaptcha();
  }, [ready]);
  const addLink = () => {
    const value = draft.trim();
    if (value.length > 300 || !IMAGE_URL.test(value)) {
      setState({ type: "error", text: "Link must start with http(s) and end with an image extension like .png, .jpg, or .gif." });
      return;
    }
    if (!links.includes(value)) setLinks([...links, value]);
    setDraft("");
    setState({ type: "idle", text: "" });
  };

  const add = (list) => {
    const picked = [...list].filter((file) => file.type.startsWith("image/") && file.size <= MAX_BYTES);
    const next = [...files, ...picked].slice(0, MAX_FILES);
    setFiles(next);
    const skipped = list.length - (next.length - files.length);
    setState(skipped > 0 ? { type: "error", text: "Some files were skipped. Images only, max 10 MB each, up to 10 photos." } : { type: "idle", text: "" });
  };

  const post = async (fields) => {
    const body = new FormData();
    Object.entries({ name, username, captcha: captcha.token, answer, ...fields }).forEach(([key, value]) => body.append(key, value));
    const res = await fetch("/api/request", { method: "POST", body });
    if (!res.ok) throw new Error(res.status === 403 ? "captcha" : "failed");
  };

  const submit = async (e) => {
    e.preventDefault();
    const chunks = Array.from({ length: Math.ceil(links.length / CHUNK) }, (_, i) => links.slice(i * CHUNK, (i + 1) * CHUNK));
    try {
      for (const [index, file] of files.entries()) {
        setState({ type: "busy", text: `Sending photo ${index + 1} of ${files.length}...` });
        await post({ index: index + 1, total: files.length, photo: await fit(file) });
      }
      for (const [index, chunk] of chunks.entries()) {
        setState({ type: "busy", text: `Sending links ${index + 1} of ${chunks.length}...` });
        await post({ index: index + 1, total: chunks.length, links: JSON.stringify(chunk) });
      }
      setFiles([]);
      setLinks([]);
      setName("");
      setUsername("");
      setState({ type: "done", text: "Request sent. Thank you!" });
    } catch (err) {
      if (err.message === "captcha") loadCaptcha();
      setState({ type: "error", text: err.message === "captcha" ? "Wrong or expired code. Try the new one." : "Something went wrong. Please try again later." });
    }
  };

  return (
    <Page className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10 md:px-6 md:py-16">
      <section className="flex flex-col gap-4">
        <p className="font-mono text-[12px] font-medium uppercase text-mute">Request</p>
        <h1 className="text-[32px] font-semibold leading-10 tracking-[-1.28px] text-ink md:text-[48px] md:leading-[48px] md:tracking-[-2.4px]">
          Send us your photos.
        </h1>
        <p className="text-[16px] leading-6">Drop up to 10 photos, 10 MB each. They are sent straight to the Discord server for review.</p>
      </section>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required maxLength={50} className={FIELD} />
        <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Roblox username" required maxLength={50} className={FIELD} />
        <button
          type="button"
          onClick={() => input.current.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            add(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border border-dashed p-8 text-[14px] ${over ? "border-hairline-strong bg-hover text-ink" : "border-hairline bg-elevated text-body hover:bg-hover"}`}
        >
          <Icon name="upload" size={24} />
          Drag and drop photos here, or tap to browse
        </button>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            add(e.target.files);
            e.target.value = "";
          }}
        />
        {files.length > 0 && (
          <ul className="flex flex-col divide-y divide-hairline rounded-lg border border-hairline bg-elevated">
            {files.map((file, index) => (
              <li key={`${file.name}-${index}`} className="flex items-center justify-between gap-3 px-4 py-2 text-[14px]">
                <span className="truncate text-ink">{file.name}</span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-[12px] text-mute">{(file.size / 1048576).toFixed(1)} MB</span>
                  <button
                    type="button"
                    aria-label={`Remove ${file.name}`}
                    onClick={() => setFiles(files.filter((_, i) => i !== index))}
                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-md border border-hairline bg-canvas hover:bg-hover"
                  >
                    <Icon name="close" size={14} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex gap-2">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addLink();
                }
              }}
              placeholder="Image link ending in .png, .jpg, .gif ..."
              className={FIELD}
            />
            <button type="button" onClick={addLink} className={`${BUTTON} shrink-0 cursor-pointer border-hairline bg-canvas text-ink hover:bg-hover`}>
              Add link
            </button>
          </div>
          {links.length > 0 && (
            <ul className="flex flex-col divide-y divide-hairline rounded-lg border border-hairline bg-elevated">
              {links.map((link) => (
                <li key={link} className="flex items-center justify-between gap-3 px-4 py-2 text-[14px]">
                  <span className="truncate text-ink">{link}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${link}`}
                    onClick={() => setLinks(links.filter((item) => item !== link))}
                    className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-md border border-hairline bg-canvas hover:bg-hover"
                  >
                    <Icon name="close" size={14} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {state.text && <p className={`text-[14px] ${state.type === "error" ? "text-ink" : "text-mute"}`}>{state.text}</p>}
        {ready && (
          <div className="flex flex-col gap-2">
            <p className="font-mono text-[12px] font-medium uppercase text-mute">Verification</p>
            <div className="flex items-center gap-2">
              {captcha.image ? (
                <img
                  src={`data:image/svg+xml;utf8,${encodeURIComponent(captcha.image)}`}
                  alt="Captcha"
                  className="h-14 w-40 shrink-0 rounded-md border border-hairline"
                />
              ) : (
                <div className="h-14 w-40 shrink-0 rounded-md border border-hairline bg-elevated" />
              )}
              <button type="button" onClick={loadCaptcha} className={`${BUTTON} cursor-pointer border-hairline bg-canvas text-ink hover:bg-hover`}>
                New code
              </button>
            </div>
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value.toUpperCase())}
              maxLength={5}
              placeholder="Type the 5 characters"
              autoComplete="off"
              className={FIELD}
            />
          </div>
        )}
        {canSend && (
          <button
            type="submit"
            disabled={busy}
            className={`${BUTTON} w-fit cursor-pointer border-transparent bg-primary text-on-primary disabled:cursor-not-allowed disabled:opacity-50`}
          >
            {busy ? "Sending..." : "Send request"}
          </button>
        )}
      </form>
    </Page>
  );
}