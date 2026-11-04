/**
 * eventSource() quyết định Google ghi chuyển đổi offline là WEB, PHONE hay
 * MESSAGE. WhatsApp từng rơi xuống WEB vì thiếu trong danh sách (sửa 04/11/2026).
 */
import { AdsService } from "./ads.service";

const dichVu = new AdsService(null as never, null as never, null as never, null as never);
const nguon = (kenh: string | null) => (dichVu as any).eventSource(kenh);

describe("AdsService.eventSource", () => {
  it.each(["zalo", "messenger", "whatsapp", "WhatsApp", "message"])("%s → MESSAGE", (kenh) => {
    expect(nguon(kenh)).toBe("MESSAGE");
  });

  it.each(["phone", "call"])("%s → PHONE", (kenh) => {
    expect(nguon(kenh)).toBe("PHONE");
  });

  it.each([null, "", "web", "khac"])("%s → WEB", (kenh) => {
    expect(nguon(kenh)).toBe("WEB");
  });
});
