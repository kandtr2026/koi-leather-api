/**
 * Nhận ra khách đến từ trợ lý AI (A Khoa 15/12/2026: "Tách từ AI riêng ra").
 *
 * Hai tín hiệu:
 *  1. Referrer là trang chat AI (chatgpt.com, gemini.google.com, claude.ai,
 *     perplexity.ai, copilot.microsoft.com, l.meta.ai, chat.deepseek.com, grok…).
 *  2. Link mang utm_source của AI (ChatGPT tự gắn ?utm_source=chatgpt.com).
 *     Tham số này nằm trên PATH ở lượt đầu, và trong REFERRER (koileather.com/
 *     ?utm_source=chatgpt.com) ở các lượt bấm tiếp theo trong web.
 *
 * Hàm thuần để test không cần cơ sở dữ liệu.
 */
const HOST_AI = [
  "chatgpt.com",
  "chat.openai.com",
  "openai.com",
  "gemini.google.com",
  "bard.google.com",
  "claude.ai",
  "perplexity.ai",
  "copilot.microsoft.com",
  "meta.ai",
  "deepseek.com",
  "grok.com",
  "you.com",
  "phind.com",
  "poe.com",
];

const UTM_AI = /[?&]utm_source=(chatgpt|openai|claude|perplexity|gemini|copilot|deepseek|grok|meta\.ai|you\.com|phind)/i;

export function laNguonAI(referrer: string | null | undefined, path?: string | null): boolean {
  if (UTM_AI.test(path || "")) return true;
  if (!referrer) return false;
  if (UTM_AI.test(referrer)) return true;
  let h: string;
  try {
    h = new URL(referrer).hostname.toLowerCase();
  } catch {
    return false;
  }
  return HOST_AI.some((d) => h === d || h.endsWith(`.${d}`));
}
