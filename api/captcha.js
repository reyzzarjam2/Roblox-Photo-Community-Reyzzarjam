import { randomInt } from "node:crypto";
import { issue } from "./_captcha.js";

const rand = (min, max) => randomInt(min, max + 1);

const draw = (text) => {
  const letters = [...text]
    .map(
      (char, i) =>
        `<text x="${14 + i * 28}" y="${rand(34, 44)}" font-size="${rand(26, 32)}" font-family="monospace" font-weight="700" fill="#e5e5e5" transform="rotate(${rand(-22, 22)} ${20 + i * 28} 30)">${char}</text>`
    )
    .join("");
  const lines = Array.from(
    { length: 7 },
    () => `<path d="M${rand(0, 160)} ${rand(0, 56)} Q${rand(0, 160)} ${rand(0, 56)} ${rand(0, 160)} ${rand(0, 56)}" stroke="#737373" stroke-width="1.5" fill="none"/>`
  ).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="56" viewBox="0 0 160 56"><rect width="160" height="56" fill="#171717"/>${letters}${lines}</svg>`;
};

export function GET() {
  if (!process.env.CAPTCHA_SECRET) return Response.json({ error: "Captcha is not configured" }, { status: 500 });
  const { answer, token } = issue();
  return Response.json({ token, image: draw(answer) }, { headers: { "Cache-Control": "no-store" } });
}