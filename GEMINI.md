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

## [2026-05-17]
### Cập nhật chức năng My Tasks
- **Tác vụ**: Thêm các chức năng CRUD (Tạo mới, Xem, Sửa trạng thái, Xóa) trong mục "My Tasks".
- **Hành động**:
    - **Frontend - Cấu trúc**: Cập nhật `App.tsx` và `Layout.tsx` để hỗ trợ chuyển đổi tab giữa "Board" và "My Tasks".
    - **Frontend - Component**: Tạo mới component `MyTasks.tsx` hiển thị danh sách các tác vụ dưới dạng bảng (table).
    - **Tính năng Create**: Thêm logic tạo mới tác vụ inline trong bảng. Nếu người dùng bấm ra ngoài (`handleClickOutside`), ô nhập liệu sẽ tự động đóng lại để hủy thao tác.
    - **Tính năng Read**: Render danh sách theo dạng hàng dọc trong table.
    - **Tính năng Update**: Tích hợp menu dropdown cho phép đổi nhanh trạng thái (To Do, In Progress, Done) với màu sắc trực quan (đỏ, xanh dương, xanh lá).
    - **Tính năng Delete**: Thêm nút xóa (icon thùng rác) xuất hiện khi hover vào từng hàng.
- **Kết quả**: Giao diện My Tasks hoạt động trơn tru với các thao tác CRUD nhanh chóng, phản hồi lập tức và thân thiện với người dùng (hủy tạo bằng click outside).

### Tinh chỉnh UI Dropdown trong My Tasks
- **Tác vụ**: Cải thiện trải nghiệm người dùng (UX) và giao diện (UI) cho menu chọn trạng thái (dropdown) trong bảng My Tasks.
- **Hành động**:
    - **Hiển thị trực quan**: Thêm icon mũi tên trỏ xuống bên cạnh trạng thái hiện tại để người dùng dễ dàng nhận biết chức năng dropdown.
    - **Cải thiện CSS Dropdown Menu**: Cập nhật background của menu thành màu trắng, tạo sự tách biệt rõ ràng.
    - **Hiệu ứng tương tác (Hover)**: Áp dụng hiệu ứng hover mượt mà cho các tùy chọn: background chuyển sang màu xanh, thêm viền xanh (blue border) và hiệu ứng thu nhỏ nhẹ (scale down) để tạo cảm giác bấm chân thực và cao cấp.
- **Kết quả**: Giao diện Dropdown trở nên hiện đại, trực quan, tăng sự phản hồi và trải nghiệm cho người dùng theo đúng phong cách Jira.

## [2026-05-18]
### Thiết kế & Triển khai Workflow Liên kết (My Tasks <-> Board)
- **Tác vụ**: Xây dựng cầu nối tương tác nâng cao giữa danh sách cá nhân (`My Tasks`) và Kanban Sprint (`Board`), tạo trải nghiệm liền mạch kiểu Jira.
- **Hành động**:
    1. **Nâng cấp Quản lý State tập trung (State Lifting)**:
        - Đưa danh sách `tasks` lên component cha `App.tsx` để chia sẻ chung dữ liệu cho cả `KanbanBoard` và `MyTasks`.
        - Loại bỏ việc gọi API lặp lại khi chuyển tab, giúp ứng dụng chuyển trang và hiển thị dữ liệu ngay lập tức (Instant Render), tối ưu hóa việc phân cột qua `useMemo` trong `KanbanBoard.tsx`.
    2. **Triển khai Tính năng Định vị nhanh & Làm nổi bật (Quick Locate & Highlight)**:
        - Thêm nút định vị (icon `LayoutGrid` / Board) ở cột hành động của từng dòng trong bảng `My Tasks`.
        - Khi nhấp vào, ứng dụng sẽ chuyển ngay sang tab `Board` và làm nổi bật thẻ `TaskCard` tương ứng bằng viền xanh dương, bóng mờ lan tỏa (`shadow-lg`), phóng to nhẹ (`scale-[1.03]`) kèm hiệu ứng nhấp nháy (`animate-pulse`) trong 2.5 giây.
    3. **Tích hợp Thanh Tiến độ Toàn cục (Global Progress Bar)**:
        - Thiết kế một Widget tiến độ Sprint ở Header của ứng dụng, hiển thị tỷ lệ hoàn thành tác vụ (`Done` / `Total`) trực quan.
        - Thanh tiến độ được đồng bộ hóa real-time tự động cập nhật ngay khi trạng thái thay đổi ở bất cứ tab nào.
- **Kết quả**: Ứng dụng hoạt động trơn tru với hiệu năng cao, trải nghiệm chuyển tab mượt mà và trực quan hóa rõ ràng dòng công việc (Workflow) liên kết mật thiết giữa 2 chế độ hiển thị Board và List.

### Thiết kế & Triển khai Responsive & Thân thiện Mobile (Mobile-first UX)
- **Tác vụ**: Tinh chỉnh giao diện và mã nguồn để ứng dụng hoạt động mượt mà, trực quan trên các thiết bị di động và tablet, chuẩn hóa theo chuẩn trải nghiệm di động của Jira.
- **Kế hoạch hành động**:
    1. **Nâng cấp Navigation Sidebar thành Slide-out Drawer**:
        - Trên desktop: Giữ Sidebar cố định rộng `w-64` để dễ thao tác.
        - Trên mobile: Biến Sidebar thành dạng Drawer trượt mượt mà (`-translate-x-full` sang `translate-x-0`) đi kèm lớp phủ nền mờ (backdrop overlay) tối màu.
        - Tích hợp nút Hamburger Menu trên Header và nút đóng (`X`) để điều khiển đóng/mở dễ dàng bằng cử chỉ chạm.
    2. **Tái cấu trúc danh sách My Tasks trên Mobile**:
        - Ẩn dạng bảng (table) cồng kềnh trên thiết bị có màn hình nhỏ (`hidden md:table`).
        - Thay thế bằng hiển thị dạng danh sách thẻ (Card List) dọc trên mobile (`block md:hidden`). Mỗi thẻ tối ưu hóa không gian hiển thị tiêu đề, độ ưu tiên, trạng thái dropdown và các nút hành động (định vị, xóa) trực quan.
    3. **Tối ưu hóa các nút bấm & tương tác chạm (Touch Targets)**:
        - Mở rộng kích thước chạm của các nút, khoảng cách padding trong dropdown và input tạo mới để người dùng thao tác bằng ngón tay không bị bấm nhầm.

## [2026-05-18]
### Triển khai Priority Dropdown & Đồng bộ hóa Độ ưu tiên (My Tasks <-> Board)
- **Tác vụ**: Xây dựng tính năng chỉnh sửa độ ưu tiên tác vụ (Priority Dropdown) trực quan, đồng bộ hóa tức thì trên cả 2 chế độ hiển thị My Tasks và Kanban Board.
- **Tư vấn Thiết kế UX**:
    - Thay vì giới hạn chỉnh sửa, chúng ta triển khai chỉnh sửa ở **cả hai trang** nhưng với 2 biến thể khác nhau để tối ưu hóa không gian:
        1. **Trong My Tasks**: Hiển thị dropdown đầy đủ (`full`) trong cột Priority của bảng máy tính để chọn nhanh.
        2. **Trên Board**: Nhấp trực tiếp vào badge Priority (`minimal`) nhỏ nhắn trên mỗi thẻ `TaskCard` để mở ra dropdown lựa chọn nhanh. Vừa tiết kiệm không gian, vừa tránh click nhầm khi kéo thả, lại giữ cho Kanban Board cực kỳ tối giản.
- **Hành động**:
    1. **Tạo Component Tách biệt Reusable**:
        - Viết mới component `PriorityDropdown.tsx` dùng chung, hỗ trợ 2 biến thể `full` và `minimal` kèm icon `AlertCircle` chuẩn Jira.
        - Cấu hình màu sắc êm dịu (High: đỏ nhạt, Medium: cam nhạt, Low: xanh dương nhạt).
    2. **Đồng bộ State Toàn cục & API**:
        - Thêm handler `handleUpdatePriority` vào component cha `App.tsx` gọi endpoint `PATCH /api/tasks/:id` để lưu trữ lâu dài trong cơ sở dữ liệu.
        - Cập nhật các component trung gian `KanbanBoard` và `Column` để truyền tải callback cập nhật.
    3. **Tương thích Mobile**:
        - Trên mobile cards của `MyTasks`, thay thế badge priority tĩnh bằng `PriorityDropdown` dạng `minimal` ngay cạnh tên tác vụ, giúp người dùng chạm để sửa đổi tức thì trên di động.
- **Kết quả**: Hệ thống quản lý độ ưu tiên hoạt động hoàn hảo, mượt mà, phản hồi real-time và mang lại trải nghiệm chuẩn hóa của công cụ Jira cao cấp.

### Tinh chỉnh UI/UX Priority Dropdown & Sửa lỗi hiển thị trên Board
- **Tác vụ**: Đổi màu mức độ ưu tiên `Medium` để tăng độ tương phản và sửa lỗi menu dropdown của thẻ task cuối cùng bị che khuất bởi nút "Create issue" dưới cùng cột.
- **Hành động**:
    1. **Nâng cấp bảng màu Medium**: Thay màu cam sáng cũ bằng **màu vàng sậm (Golden Amber)** thông qua hệ màu `bg-amber-50`, `border-amber-300/80` và `text-amber-800` kèm icon `text-amber-600` để tăng tính trực quan, sang trọng và dễ đọc.
    2. **Khắc phục triệt để lỗi che khuất & Cuộn scroll ngoài ý muốn (React Portal)**:
        - Tái cấu trúc `PriorityDropdown.tsx` để render danh sách lựa chọn trực tiếp vào `document.body` thông qua **React Portal (`createPortal`)** thay vì render inline absolute.
        - **Cơ chế hoạt động**:
            *   Menu hoàn toàn độc lập khỏi cấu trúc DOM của cột Kanban hay bảng My Tasks, cho phép nó tự do float (chèn đè lên trên) bất kỳ đường biên cuộn (`overflow-y-auto`) hay nút bấm ở cận dưới.
            *   Tọa độ được tính toán động thông qua `getBoundingClientRect()` của nút kích hoạt và tự động định vị khớp hoàn hảo theo pixel.
            *   Tích hợp bộ lắng nghe sự kiện **Tự động đóng khi cuộn (Auto-close on scroll)** ở bất kỳ vùng chứa nào nhằm chống hiện tượng trôi vị trí (scroll desync).
- **Kết quả**:
    - Mức độ ưu tiên Medium hiển thị sắc nét, dễ nhìn và sang trọng.
    - Menu dropdown hoạt động trơn tru 100%, không bị ảnh hưởng bởi bất kỳ cận trên hay cận dưới nào, hiển thị chồng lên tất cả các thành phần biên cuộn và hoàn toàn không sinh ra thanh cuộn phụ.


## [2026-05-18]
### Thiết kế & Triển khai Trang Cài đặt (Settings) & Chế độ tối (Dark Mode)
- **Tác vụ**: Xây dựng trang Cài đặt hoàn chỉnh và tích hợp tính năng bật/tắt chế độ tối (Dark Mode) đồng bộ trên toàn ứng dụng.
- **Hành động**:
    1. **Tạo mới Component Settings**:
        - Viết mới component `Settings.tsx` (<120 dòng, sạch sẽ, tối giản).
        - Thiết kế một công tắc bật/tắt (Toggle Switch) cao cấp kèm theo hiệu ứng trượt, đổ bóng và icon `Sun`/`Moon` xoay nhẹ khi click.
        - Tích hợp thêm các tùy chọn giả định cao cấp khác (Màu sắc thương hiệu, Tự động đồng bộ, Âm thanh thông báo).
    2. **Kích hoạt Dark Mode trong Tailwind CSS v4**:
        - Cập nhật `client/src/index.css` để thêm directive `@variant dark (&:where(.dark, .dark *))` kích hoạt tính năng dark mode theo lớp (class-based dark mode).
        - Thiết lập ghi đè scrollbar tối màu (`.dark ::-webkit-scrollbar-track` và `::-webkit-scrollbar-thumb`) để tạo cảm giác đồng bộ tuyệt đối.
    3. **Quản lý trạng thái và Đồng bộ hóa toàn cục**:
        - Đưa state `isDarkMode` vào component gốc `App.tsx` và liên kết với `localStorage` giúp ghi nhớ lựa chọn của người dùng ngay cả khi tải lại trang.
        - Cập nhật `Layout.tsx` và `App.tsx` với các utility class `dark:` để tự động đổi màu nền, màu chữ và màu viền mượt mà (transition).
        - **Thiết kế đồng bộ hóa Dark Mode cho Board và My Tasks**:
            *   **Kanban Board**: Thêm `dark:bg-slate-900/50` và viền tối `dark:border-slate-800/40` cho các cột (`Column.tsx`). Thẻ task (`TaskCard.tsx`) chuyển màu nền sang `dark:bg-slate-800` với viền `dark:border-slate-700/80` và tiêu đề trắng sáng `dark:text-slate-100`.
            *   **My Tasks**: Cập nhật container bảng chính thành `dark:bg-[#1e293b]` và viền `dark:border-slate-800`. Thanh tiêu đề bảng chuyển sang `dark:bg-slate-900/50`. Các hàng trong bảng và thẻ Mobile Card đều được bổ sung các class dark mode (`dark:bg-slate-850`, `dark:hover:bg-blue-950/10`) giúp toàn bộ dữ liệu hiển thị vô cùng sắc nét, có chiều sâu trên nền tối.
            *   **Tinh chỉnh Dropdown (Status & Priority)**:
                *   **Màu nền Menu**: Chuyển màu nền menu popup của `PriorityDropdown` từ màu trắng sang xám tối `dark:bg-slate-800` với viền `dark:border-slate-700` đồng bộ hoàn toàn.
                *   **Nút nhấn clickable**: Sửa đổi nút trigger bấm của cả `StatusDropdown` và `PriorityDropdown` trong Dark Mode thành **tông màu sáng/nổi bật hơn** để tạo sự tách biệt trực quan cao cấp, báo hiệu rõ ràng cho người dùng đó là các nút có thể nhấp được:
                    - **Status**: Done = `dark:bg-emerald-950/45`, In Progress = `dark:bg-blue-950/45`, To Do = `dark:bg-slate-700/60` (sáng rõ trên nền tối).
                    - **Priority**: High = `dark:bg-red-950/45`, Medium = `dark:bg-amber-950/45`, Low = `dark:bg-blue-950/45`, Low/Default = `dark:bg-slate-700/60`.
- **Kết quả**: Trang cài đặt hoạt động hoàn hảo, mượt mà. Toàn bộ Layout, Sidebar, Header, trang cài đặt, các cột Kanban, thẻ TaskCard, bảng danh sách My Tasks cùng các menu Dropdown đều chuyển đổi qua lại giữa chế độ sáng và chế độ tối ngay lập tức, đem lại trải nghiệm chuyên nghiệp, đồng bộ và đẳng cấp tuyệt đối. Nút bấm tương tác trong chế độ tối hiển thị cực kỳ nổi bật và dễ nhận biết.

### Khắc phục Lỗi Tạo Mới Tác Vụ (Click-Outside Event Conflict)
- **Tác vụ**: Sửa lỗi form tạo mới tác vụ bị tự động đóng mà không lưu khi người dùng dùng chuột click vào ô input hoặc nút bấm "Save" trong màn hình "My Tasks".
- **Hành động**:
    - **Phân tích nguyên nhân**: Ứng dụng render song song cả Desktop (Table) và Mobile (Cards) trong React DOM (chỉ ẩn bằng Tailwind CSS classes). Khi nhấp chuột vào ô input của Desktop, nó kích hoạt điều kiện đóng "click-outside" của Mobile (do nằm ngoài mobile wrapper) và ngược lại, gây ra xung đột khiến form biến mất ngay lập tức.
    - **Điều chỉnh mã nguồn**: Sửa đổi logic `handleClickOutside` trong `MyTasks.tsx` để **chỉ thực hiện đóng form khi click chuột nằm ngoài CẢ HAI vùng nhập liệu** (Desktop table row và Mobile card).
- **Kết quả**: Người dùng có thể click chuột vào ô input, gõ tên công việc thoải mái, và nhấn nút "Save" để lưu tác vụ thành công 100%. Dữ liệu được tạo mới hiển thị tức thì tại cả My Tasks và Kanban Board mà không có bất kỳ xung đột nào.
