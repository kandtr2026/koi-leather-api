/**
 * Tách nguồn "ai" (ChatGPT, Gemini, Claude, Perplexity…) khỏi other / google_organic / internal.
 */
import { AnalyticsService } from "./analytics.service";
import { laNguonAI } from "./nguon-ai";

function prismaGia() {
  const daGhi: unknown[] = [];
  return {
    daGhi,
    koiPresence: { upsert: async () => {}, deleteMany: async () => ({ count: 0 }) },
    koiPageView: { create: async (arg: unknown) => { daGhi.push(arg); } },
    koiContactClick: { create: async (arg: unknown) => { daGhi.push(arg); } },
  };
}
const luot = (path: string, referrer: string | null = null) => ({
  path, referrer, host: "koileather.com", ip: "1.2.3.4",
  ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)",
});
const dau = (p: { daGhi: unknown[] }) => p.daGhi[0] as { data: { source: string } };

describe("laNguonAI()", () => {
  it.each([
    ["https://chatgpt.com/", true],
    ["https://gemini.google.com/", true],
    ["https://claude.ai/", true],
    ["https://www.perplexity.ai/", true],
    ["https://l.meta.ai/", true],
    ["https://copilot.microsoft.com/", true],
    ["https://koileather.com/?utm_source=chatgpt.com", true],
    ["https://www.google.com/", false],
    ["https://www.facebook.com/", false],
    ["https://koileather.com/cua-hang/", false],
    [null, false],
  ])("%s -> %s", (ref, ok) => {
    expect(laNguonAI(ref as string | null)).toBe(ok);
  });
  it("utm_source=chatgpt.com trên path, không referrer", () => {
    expect(laNguonAI(null, "/?utm_source=chatgpt.com")).toBe(true);
  });
});

describe("nguon() — nhóm ai", () => {
  it("gemini.google.com -> ai (không phải google_organic)", async () => {
    const p = prismaGia();
    await new AnalyticsService(p as never).track(luot("/", "https://gemini.google.com/"));
    expect(dau(p).data.source).toBe("ai");
  });
  it("chatgpt.com -> ai", async () => {
    const p = prismaGia();
    await new AnalyticsService(p as never).track(luot("/", "https://chatgpt.com/"));
    expect(dau(p).data.source).toBe("ai");
  });
  it("lượt bấm trong web nhưng referrer còn utm chatgpt -> ai", async () => {
    const p = prismaGia();
    await new AnalyticsService(p as never).track(luot("/cua-hang/", "https://koileather.com/?utm_source=chatgpt.com"));
    expect(dau(p).data.source).toBe("ai");
  });
  it("gclid vẫn thắng -> google_ads", async () => {
    const p = prismaGia();
    await new AnalyticsService(p as never).track(luot("/?gclid=x", "https://chatgpt.com/"));
    expect(dau(p).data.source).toBe("google_ads");
  });
  it("google thường vẫn google_organic", async () => {
    const p = prismaGia();
    await new AnalyticsService(p as never).track(luot("/", "https://www.google.com/"));
    expect(dau(p).data.source).toBe("google_organic");
  });
});
