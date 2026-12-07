import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

const CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const TTL_MS = 10 * 60 * 1000;

const mac = (answer, exp) => createHmac("sha256", process.env.CAPTCHA_SECRET).update(`${answer}.${exp}`).digest("hex");

export const issue = () => {
  const answer = Array.from({ length: 5 }, () => CHARS[randomInt(CHARS.length)]).join("");
  const exp = Date.now() + TTL_MS;
  return { answer, token: `${exp}.${mac(answer, exp)}` };
};

export const verify = (token, input) => {
  if (!process.env.CAPTCHA_SECRET) return false;
  const [exp, sig = ""] = token.split(".");
  if (!Number(exp) || Number(exp) < Date.now()) return false;
  const expected = Buffer.from(mac(input.trim().toUpperCase(), exp));
  const actual = Buffer.from(sig);
  return expected.length === actual.length && timingSafeEqual(expected, actual);
};