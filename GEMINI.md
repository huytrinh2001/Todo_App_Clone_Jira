# Nhật ký thay đổi (GEMINI.md)

Dự án: **Advanced Todo App (Jira Style)**
Khởi tạo: 2026-05-16

## [2026-05-16]
### Đã thực hiện
- **Tác vụ**: Khởi tạo cấu trúc dự án và xây dựng giao diện Frontend cơ bản.
- **Hành động**: 
    - Tạo project React (Vite + TS).
    - Cấu hình Tailwind CSS với bảng màu Jira.
    - Xây dựng các component chính: `Layout`, `KanbanBoard`, `Column`, `TaskCard`.
    - Định nghĩa TypeScript types cho Task và Column.
    - Khởi chạy server local tại `http://localhost:5173/`.
    - Sửa lỗi tương thích Tailwind CSS v4 bằng cách cập nhật `@tailwindcss/postcss`.
    - Sửa lỗi TypeScript `verbatimModuleSyntax` bằng cách sử dụng type-only imports.
- **Kết quả**: Giao diện Kanban board cơ bản đã hiển thị được dữ liệu mẫu, hỗ trợ responsive. Website hiện đã có thể truy cập.

### Đã thực hiện (Tiếp theo)
- **Tác vụ**: Thêm các thao tác CRUD và hiệu ứng UI cho TaskCard.
- **Hành động**:
    - **Backend**: Thêm API `POST` (tạo mới), `PATCH` (cập nhật) và `DELETE` (xóa) task trong `server/src/index.ts`.
    - **Frontend - UI**: Thêm nút Edit và Delete (hiện khi hover) cho `TaskCard`. Thêm hiệu ứng `hover:-translate-y-1`, `shadow-md`, viền `border-jira-blue` mượt mà với `transition-all duration-300`.
    - **Frontend - Logic**: Tích hợp inline input trong `Column.tsx` để thêm task nhanh. Kết nối API thực tế qua `KanbanBoard.tsx` bằng `fetch`.
- **Kết quả**: Ứng dụng đã có thể thêm, sửa, xóa task trực tiếp. Các thẻ task có hiệu ứng nâng lên, đổ bóng và hiện viền xanh khi hover theo đúng yêu cầu.

## [2026-05-16]
### Cập nhật bổ sung
- **Tác vụ**: Sửa lỗi giao diện hover bị che khuất.
- **Hành động**: Thêm padding (`p-2 -m-2`) vào danh sách task (`Column.tsx`) để mở rộng vùng hiển thị cho shadow. Thêm `hover:z-10` vào thẻ task (`TaskCard.tsx`) để thẻ luôn hiển thị lên trên khi tương tác.
