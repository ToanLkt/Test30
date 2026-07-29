# Northstar Platform

Nền tảng demo React 19 + TypeScript + Vite với kiến trúc feature-based nhẹ, sẵn sàng mở rộng.

## Bắt đầu

```bash
npm install
npm run dev
```

Các lệnh khác: `npm run build`, `npm run lint`, `npm run format`.

## Cấu trúc

`src/app`, `assets`, `components`, `features`, `hooks`, `layouts`, `pages`, `routes`, `services`, `stores`, `styles`, `types`, `utils` được tách riêng để bổ sung feature và testing sau này mà không cần đổi kiến trúc. Dữ liệu đăng nhập hiện là mock; API Axios đọc từ `VITE_API_URL`.

Project này cố ý không bao gồm testing framework hoặc test scripts.
