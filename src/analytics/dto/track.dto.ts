import { IsString, IsOptional, MaxLength, IsInt, Min } from "class-validator";

/**
 * Kiểm tra xem giá trị có phải UUID v4 hợp lệ không.
 *
 * Dùng ở tầng service để CHUYỂN giá trị sai thành null, KHÔNG dùng làm
 * decorator class-validator — decorator ném 400, còn yêu cầu ở đây là sai
 * → bỏ qua (ghi null) chứ không từ chối request.
 */
export function laUuidV4(val: unknown): val is string {
  return (
    typeof val === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      val,
    )
  );
}

export class TrackPageViewDto {
  @IsString()
  @MaxLength(512)
  visitorHash: string;

  @IsString()
  @MaxLength(512)
  path: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  referrer?: string;

  @IsOptional()
  @IsString()
  @MaxLength(2048)
  userAgent?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  scrollDepth?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  timeOnPage?: number;

  /**
   * Mã khách lâu dài — UUID v4 từ localStorage phía storefront.
   *
   * Optional + chỉ kiểm kiểu string: giá trị sai định dạng UUID sẽ được
   * service chuyển thành null LÚC GHI, không ném 400. Thứ tự deploy backend
   * trước frontend nên trường này PHẢI chấp nhận vắng mặt.
   */
  @IsOptional()
  @IsString()
  @MaxLength(36)
  visitorId?: string;
}

export class TrackContactClickDto {
  @IsString()
  @MaxLength(512)
  visitorHash: string;

  @IsString()
  @MaxLength(100)
  channel: string;

  @IsOptional()
  @IsString()
  @MaxLength(512)
  productName?: string;

  /** Mã khách lâu dài — xem ghi chú ở TrackPageViewDto. */
  @IsOptional()
  @IsString()
  @MaxLength(36)
  visitorId?: string;
}
