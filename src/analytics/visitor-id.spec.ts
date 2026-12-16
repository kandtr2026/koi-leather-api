/**
 * Test hàm laUuidV4 — kiểm tra mã khách lâu dài có đúng UUID v4 không.
 *
 * Hàm này dùng ở tầng service để CHUYỂN giá trị sai thành null thay vì ném 400.
 * Sai một ký tự là mất dữ liệu (nếu ném) hoặc ghi rác (nếu không kiểm),
 * nên phải có test.
 */
import { laUuidV4 } from "./dto/track.dto";

describe("laUuidV4", () => {
  it("nhận UUID v4 viết thường", () => {
    expect(laUuidV4("a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d")).toBe(true);
  });

  it("nhận UUID v4 viết hoa", () => {
    expect(laUuidV4("A1B2C3D4-E5F6-4A7B-8C9D-0E1F2A3B4C5D")).toBe(true);
  });

  it("từ chối UUID v1 (version khác 4)", () => {
    // Version 1: ký tự thứ 13 là '1'
    expect(laUuidV4("a1b2c3d4-e5f6-1a7b-8c9d-0e1f2a3b4c5d")).toBe(false);
  });

  it("từ chối chuỗi rỗng", () => {
    expect(laUuidV4("")).toBe(false);
  });

  it("từ chối undefined", () => {
    expect(laUuidV4(undefined)).toBe(false);
  });

  it("từ chối null", () => {
    expect(laUuidV4(null)).toBe(false);
  });

  it("từ chối số", () => {
    expect(laUuidV4(12345)).toBe(false);
  });

  it("từ chối chuỗi ngắn", () => {
    expect(laUuidV4("not-a-uuid")).toBe(false);
  });

  it("từ chối UUID thiếu dấu gạch", () => {
    expect(laUuidV4("a1b2c3d4e5f64a7b8c9d0e1f2a3b4c5d")).toBe(false);
  });

  it("từ chối UUID có variant sai (nibble 0-7 ở byte 8)", () => {
    // Byte 8 bắt đầu bằng '0' thay vì 8/9/a/b
    expect(laUuidV4("a1b2c3d4-e5f6-4a7b-0c9d-0e1f2a3b4c5d")).toBe(false);
  });

  it("nhận UUID v4 với variant 9", () => {
    expect(laUuidV4("a1b2c3d4-e5f6-4a7b-9c9d-0e1f2a3b4c5d")).toBe(true);
  });

  it("nhận UUID v4 với variant a", () => {
    expect(laUuidV4("a1b2c3d4-e5f6-4a7b-ac9d-0e1f2a3b4c5d")).toBe(true);
  });

  it("nhận UUID v4 với variant b", () => {
    expect(laUuidV4("a1b2c3d4-e5f6-4a7b-bc9d-0e1f2a3b4c5d")).toBe(true);
  });
});
