-- Migration: thêm cột visitorId (mã khách lâu dài, UUID v4) vào ba bảng analytics.
-- Chạy THỦ CÔNG trên DB thật TRƯỚC khi deploy backend mới.
-- Dùng ADD COLUMN IF NOT EXISTS / CREATE INDEX IF NOT EXISTS để chạy lại an toàn.

-- 1. koi_page_views
ALTER TABLE koi_free_style.koi_page_views
  ADD COLUMN IF NOT EXISTS "visitorId" uuid;

CREATE INDEX IF NOT EXISTS koi_page_views_visitorId_idx
  ON koi_free_style.koi_page_views ("visitorId");

-- 2. koi_presence
ALTER TABLE koi_free_style.koi_presence
  ADD COLUMN IF NOT EXISTS "visitorId" uuid;

CREATE INDEX IF NOT EXISTS koi_presence_visitorId_idx
  ON koi_free_style.koi_presence ("visitorId");

-- 3. koi_contact_clicks
ALTER TABLE koi_free_style.koi_contact_clicks
  ADD COLUMN IF NOT EXISTS "visitorId" uuid;

CREATE INDEX IF NOT EXISTS koi_contact_clicks_visitorId_idx
  ON koi_free_style.koi_contact_clicks ("visitorId");
