# Quảng Trị Trong Trái Tim Tôi — React Landing Page

Bản dựng React (Vite + TypeScript + Tailwind v4 + shadcn/ui) lấy cảm hứng từ:

- https://quangtritrongtraitimtoi.framer.website/#coaching

## Tính năng

- Storytelling landing page: Hero, Khám phá, Ký ức, Khó khăn, Học để trở về, FAQ
- Responsive (mobile/tablet/desktop)
- Animation reveal theo scroll (IntersectionObserver)
- Tối ưu accessibility cơ bản:
  - focus-visible rõ ràng
  - tôn trọng `prefers-reduced-motion`
  - semantic sections + heading hierarchy
- Asset ảnh local trong `public/` để deploy độc lập

## Chạy local

```bash
npm install
npm run dev
```

## Build production

```bash
npm run build
npm run preview
```

## Cấu trúc chính

- `src/App.tsx` — toàn bộ layout landing page
- `src/index.css` — design tokens + utility + motion rules
- `public/img-01.jpg ... img-10.jpg` — assets hình ảnh

## Lưu ý pháp lý

Dự án này là bản "tương tự" để phục vụ học tập/triển khai nhanh. Nếu dùng công khai,
khuyến nghị thay toàn bộ nội dung/ảnh bằng tài sản sở hữu hoặc có quyền sử dụng.
