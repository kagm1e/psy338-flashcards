# English in Professional Practice · PSYC 338 — Ôn tập & Flashcard

Web ôn thi cuối kỳ **English in Professional Practice (PSYC 338)** — Tiếng Anh chuyên ngành Tâm lý học giáo dục.

**Web online: https://kagm1e.github.io/psy338-flashcards/**

## Nội dung

- **I. Tổng quan** — cấu trúc đề thi 60 phút / 10 điểm, ưu tiên ôn tập và phương pháp học.
- **Flashcard** — 9 chương, 333 từ vựng chuyên ngành (10 chủ đề trong đề cương, Chủ đề 9 Prevention và 10 Intervention được gộp thành Chương 9). Mỗi thẻ có từ loại, nghĩa tiếng Việt, định nghĩa tiếng Anh, ví dụ ngữ cảnh kèm dịch, họ từ và phát âm.
- **III. Đọc hiểu** — chiến lược Multiple Choice, True/False/Not Given và quy trình 20 phút.
- **IV. Viết tình huống** — 4 thành phần bắt buộc, 7 mẫu câu, tiêu chí chất lượng, ngôn ngữ thận trọng, quy trình 3–19–3 và bài mẫu 139 từ.

## Chạy local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # tsc -b && vite build → dist/
npm run preview   # xem bản build
```

## Công nghệ

React 18 · TypeScript · Vite 5 · React Router (HashRouter) · CSS thuần với biến theme Sáng / Tối / Sepia.

Tiến độ học, từ đánh dấu và theme được lưu trong `localStorage` của trình duyệt.

## Deploy

Push lên nhánh `main` → GitHub Actions (`.github/workflows/deploy-pages.yml`) tự động build và deploy lên GitHub Pages.
