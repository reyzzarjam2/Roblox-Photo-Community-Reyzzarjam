const MAX_BYTES = 4500000;
import { verify } from "./_captcha.js";
const IMAGE_URL = /^https?:\/\/\S+\.(?:jpe?g|png|gif|webp|avif|bmp)(?:\?\S*)?$/i;

export async function POST(request) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) return Response.json({ error: "Webhook is not configured" }, { status: 500 });

  const sameOrigin = (() => {
    try {
      return new URL(request.headers.get("origin")).host === request.headers.get("host");
    } catch {
      return false;
    }
  })();
  if (!sameOrigin) return Response.json({ error: "Forbidden" }, { status: 403 });

  const form = await request.formData();
  if (!verify(String(form.get("captcha") || ""), String(form.get("answer") || ""))) {
    return Response.json({ error: "Captcha failed" }, { status: 403 });
  }
  const name = String(form.get("name") || "").trim().slice(0, 50);
  const username = String(form.get("username") || "").trim().slice(0, 50);
  const index = Number(form.get("index")) || 1;
  const total = Number(form.get("total")) || 1;
  const photo = form.get("photo");
  const raw = (() => {
    try {
      return JSON.parse(String(form.get("links") || "[]"));
    } catch {
      return [];
    }
  })();
  const links = (Array.isArray(raw) ? raw : []).filter((link) => typeof link === "string" && link.length <= 300 && IMAGE_URL.test(link));
  const hasPhoto = photo?.type?.startsWith("image/");

  if (!name || !username || (!hasPhoto && !links.length)) {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
  if (hasPhoto && photo.size > MAX_BYTES) return Response.json({ error: "Photo is too large" }, { status: 413 });

  const body = new FormData();
  const label = hasPhoto ? `photo ${index}/${total}` : `links ${index}/${total}`;
  const content = `**${name}** (Roblox: ${username}) - ${label}${links.length ? `\n${links.join("\n")}` : ""}`;
  body.append("payload_json", JSON.stringify({ content, allowed_mentions: { parse: [] } }));
  if (hasPhoto) body.append("files[0]", photo, photo.name);

  const res = await fetch(url, { method: "POST", body });
  if (!res.ok) return Response.json({ error: "Discord rejected the request" }, { status: 502 });
  return Response.json({ ok: true });
}