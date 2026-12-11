# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit. | "Đã dựng màn Phòng họp giống mockup, npm run build thành công." (theo `docs/request.md`) | Chạy `npm run server` và `npm run dev`. Bấm "Đặt phòng này" ở cả 6 thẻ, ghi lại tên trong ô Phòng và body POST gửi đi. So với `GET /api/rooms`. Kết quả: sai tên và sức chứa; thẻ 4–6 làm server chết (bảng ở mục 2). Ảnh: `evidence/truoc-*.png`, `truoc-ket-qua.json`, `truoc-server-crash.log` |
| 2 | Sửa màn "Phòng họp" của dự án `ex05/app` (React + Vite; API Node ở `server/index.js`, cổng 5191).<br><br>1. MÀN VÀ TÀI LIỆU<br>- Màn cần sửa: "Phòng họp" — `src/Rooms.jsx` và phần header trong `src/main.jsx`.<br>- Tài liệu: `docs/design/phong-hop-v2.png` và `phong-hop-v2.html` CHỈ dùng tham khảo bố cục và kiểu dáng (lưới thẻ phòng, nút "Đặt phòng này").<br>- Mockup KHÔNG phải danh sách tính năng và KHÔNG phải nguồn dữ liệu. Mọi chữ, số, ảnh, tên người trong mockup là nội dung mẫu.<br><br>2. PHẠM VI — chỉ dựng đúng 2 thứ<br>- Danh sách phòng: mỗi thẻ hiện tên phòng và sức chứa.<br>- Nút "Đặt phòng này" trên mỗi thẻ: mở form Đặt phòng với ĐÚNG phòng đó được chọn sẵn.<br>Không đụng: `MyBookings.jsx`, `server/`, cơ sở dữ liệu, tính năng mới. `BookingForm.jsx` chỉ được sửa nếu thật sự cần để chọn sẵn phòng.<br><br>3. NGUỒN DỮ LIỆU<br>- Danh sách phòng lấy từ `GET /api/rooms` (trả `{id, name, capacity}`). Không hardcode id, tên, sức chứa.<br>- Trường API không trả (ảnh phòng, "x lịch hôm nay", tên/chức danh/ảnh người dùng ở header...) thì KHÔNG hiển thị — không bịa, không chép từ mockup.<br>- Có trạng thái đang tải và thông báo lỗi khi gọi API thất bại.<br><br>4. KHI MÂU THUẪN, BÊN NÀO ĐÚNG<br>- Dữ liệu API đúng hơn mockup: mockup có 6 phòng mà API có 3 thì hiện 3; tên khác nhau thì dùng tên API.<br>- Lời giao này đúng hơn mockup về phạm vi: thứ gì mockup có mà lời giao không yêu cầu thì không dựng.<br>- Nếu gặp mâu thuẫn khác không nằm ở trên: dừng và hỏi, không tự chọn.<br><br>KIỂM TRA TRƯỚC KHI BÁO XONG ("build thành công" chưa đủ)<br>- Chạy `npm run server` và `npm run dev`.<br>- So số thẻ, tên, sức chứa trên màn với `curl localhost:5191/api/rooms`.<br>- Bấm "Đặt phòng này" ở TỪNG phòng: ô Phòng của form phải hiện đúng tên phòng vừa bấm; bấm Đặt phòng phải thấy "Đã đặt phòng"; server không chết.<br><br>BÁO CÁO GỒM<br>a) Danh sách file đã sửa.<br>b) Bảng: id phòng (API) \| tên trên thẻ \| tên trong ô Phòng của form \| kết quả đặt.<br>c) Danh sách phần có trong mockup mà KHÔNG dựng, kèm lý do.<br>d) Lỗi thấy được ngoài phạm vi nhưng không sửa.<br>Không commit. | Giao ở hội thoại mới (agent không có ngữ cảnh trước đó). Agent trả về:<br>a) Sửa `Rooms.jsx` (bỏ mảng `ROOMS` hardcode, gọi `/api/rooms`, có trạng thái đang tải/lỗi) và `main.jsx` (bỏ tên, chức danh, avatar mẫu). Không đụng `BookingForm.jsx`, `MyBookings.jsx`, `server/`, CSS.<br>b) Bảng 3 phòng Sen/Trúc/Mai: tên trên thẻ = tên trong form, cả 3 đều "Đã đặt phòng".<br>c) Phần không dựng: 6 phòng mẫu, ảnh phòng, "x lịch hôm nay", tên/chức danh/avatar người dùng, logo và menu "Tổng quan", phụ đề mẫu, Material icons/font/Tailwind.<br>d) Ngoài phạm vi: server chết khi `roomId` không tồn tại; `BookingForm` hardcode `roomId: '1'`, không bắt lỗi fetch, không gửi `content-type`; CSS thừa; danh sách rỗng không có thông báo. | Không tin báo cáo, tự kiểm lại:<br>- Đọc diff: chỉ 2 file đổi, đúng phạm vi.<br>- Xoá `data.db` để seed lại, chạy lại server và web.<br>- Bấm "Đặt phòng này" ở từng phòng bằng Playwright: cả 3 phòng đều khớp với API, form chọn sẵn đúng phòng, báo "Đã đặt phòng".<br>- Đọc bảng `bookings`: `room_id` lần lượt 1, 2, 3; API vẫn sống.<br>- Tắt API: màn báo "Không tải được danh sách phòng".<br>- `vite build` thành công.<br>Ảnh: `evidence/sau-*.png`, `sau-ket-qua.json`, `sau-bang-bookings.txt` |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Ở lần 1, agent coi mockup là danh sách tính năng và nguồn dữ liệu. Nó chép cứng 6 phòng, tên, sức chứa, ảnh, số "x lịch hôm nay" và tên người dùng "Nguyễn Minh Anh · Quản lý vận hành" vào `Rooms.jsx` và `main.jsx`, thay vì gọi `GET /api/rooms`. Database thật chỉ có 3 phòng. Bấm "Phòng Điều Hành" thì form hiện "Phòng Sen" nhưng gửi đi `roomId: "4"`. SQLite báo `FOREIGN KEY constraint failed`, và vì handler không có `try/catch` nên server tắt luôn. Đó chính là lỗi "chọn Phòng Điều Hành, bấm đặt thì hệ thống chết". Agent vẫn báo "giống mockup, build thành công": build qua được, nhưng sản phẩm sai.

- **Phát hiện bằng cách nào:** Chạy web, bấm đặt ở từng thẻ, rồi đối chiếu màn hình với dữ liệu thật:

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng | Phòng Họp Sao Mai | Phòng Sen (từ dữ liệu) | `truoc-danh-sach-phong.png` và `GET /api/rooms` (`truoc-api-rooms.png`) |
| 2 | Số phòng | 6 thẻ | 3 phòng | `truoc-danh-sach-phong.png`, `truoc-api-rooms.png` |
| 3 | Tên thẻ 2 so với form | Thẻ ghi "Phòng Hội Thảo Titan", form hiện "Phòng Trúc" | Phòng Trúc ở cả hai | `truoc-form-the-2.png` |
| 4 | Sức chứa thẻ 2 / thẻ 3 | 20 / 12 người | 10 / 20 người | `truoc-danh-sach-phong.png` và `GET /api/rooms` |
| 5 | Đặt từ thẻ "Phòng Điều Hành" | Form hiện Phòng Sen, gửi `roomId: "4"`, server chết | Phòng không tồn tại nên không có thẻ | `truoc-form-the-4.png`, `truoc-sap-the-4.png`, `truoc-server-crash.log` |
| 6 | Đặt từ thẻ 5, 6 | Gửi `roomId` 5 và 6, server chết | Không tồn tại | `truoc-sap-the-5.png`, `truoc-sap-the-6.png` |
| 7 | "x lịch hôm nay" | 3 / 5 / 0 / 2 / 1 / 2 | API không có trường này; hôm nay (11/12) không phòng nào có lịch | `truoc-danh-sach-phong.png`, `server/db.js` |
| 8 | Người dùng ở header | "Nguyễn Minh Anh · Quản lý vận hành" kèm avatar | Không có API người dùng; app đặt lịch dưới tên `Nam` | `truoc-danh-sach-phong.png` |

- **Đã xử lý và kiểm lại ra sao:**
  - Viết lời giao lần 2 với đủ 4 ý: màn và tài liệu, phạm vi, nguồn dữ liệu, bên nào đúng khi mâu thuẫn. Lời giao bắt agent bấm thử từng phòng và liệt kê phần không dựng.
  - Giao ở hội thoại mới. Kiểm lại như cột cuối của lần 2:

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Tên phòng và sức chứa | Sen 6, Trúc 10, Mai 20 | Sen 6, Trúc 10, Mai 20 | `sau-danh-sach-phong.png` và `GET /api/rooms` (`sau-api-rooms.png`) |
| 2 | Đặt từ Phòng Sen | Form chọn sẵn Phòng Sen, báo "Đã đặt phòng" | Như vậy | `sau-form-the-1.png`, `sau-ket-qua-the-1.png` |
| 3 | Đặt từ Phòng Trúc | Form chọn sẵn Phòng Trúc, báo "Đã đặt phòng" | Như vậy | `sau-form-the-2.png`, `sau-ket-qua-the-2.png` |
| 4 | Đặt từ Phòng Mai | Form chọn sẵn Phòng Mai, báo "Đã đặt phòng" | Như vậy | `sau-form-the-3.png`, `sau-ket-qua-the-3.png` |
| 5 | Lịch ghi đúng phòng, server còn sống | `room_id` 1, 2, 3; API trả 200 | Như vậy | `sau-bang-bookings.txt`, `sau-ket-qua.json` |
| 6 | API tắt | Màn báo "Không tải được danh sách phòng" | Có báo lỗi | `sau-api-tat-bao-loi.png` |

  - Lần 2 không thấy agent làm lệch: chỉ 2 file đổi, không đụng ngoài phạm vi.
  - Còn tồn đọng, cần giao riêng: server vẫn chết nếu ai đó gửi POST với `roomId` không tồn tại, vì lỗi gốc trong `server/index.js` chưa sửa.
