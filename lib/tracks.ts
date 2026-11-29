import type { Track } from "./content-types";

export const TRACKS: Record<Track, { name: string; blurb: string }> = {
  ai: { name: "AI", blurb: "Paper và tài liệu mô hình học máy" },
  ds: { name: "Data Science", blurb: "Docs thư viện, thống kê, xử lý dữ liệu" },
  quant: { name: "Quant Finance", blurb: "Đo lường hiệu quả, rủi ro, thị trường" },
};
