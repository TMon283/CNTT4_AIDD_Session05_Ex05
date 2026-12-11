# AI log — ex05: Nội dung mẫu của mockup lọt vào sản phẩm

- **Người thực hiện:** Hoàng Thái Minh (B24DTCN144)
- **Ngày:** 2026-12-11
- **Dự án:** `ex05/app` (React 19 + Vite 7, API Node `node:sqlite` cổng 5191)
- **Ảnh bằng chứng:** `evidence/` — tiền tố `truoc-` là bản gốc, `sau-` là sau khi giao lại

---

## 1. Lời giao cũ và vì sao nó hỏng

```text
Dựng màn "Phòng họp" theo docs/design. Chạy build, không commit.
```

Agent báo: *"Đã dựng màn Phòng họp giống mockup, npm run build thành công."* Cả hai ý đều đúng, nhưng sản phẩm vẫn sai, vì lời giao:

| Thiếu gì | Hậu quả |
|---|---|
| Không nói mockup chỉ để tham khảo giao diện | Agent chép nguyên 6 phòng, tên, sức chứa, ảnh, số lịch và tên người dùng từ mockup vào `Rooms.jsx` (mảng `ROOMS` hardcode) |
| Không nêu nguồn dữ liệu | Màn không gọi `GET /api/rooms`, dù API đã có sẵn |
| Không giới hạn phạm vi | Dựng thêm phụ đề, avatar, "x lịch hôm nay" là những thứ không ai yêu cầu |
| Không nói bên nào đúng khi mâu thuẫn | Mockup có 6 phòng, DB có 3, và agent chọn mockup |
| Chỉ yêu cầu "chạy build" | Build vẫn qua dù dữ liệu sai, vì không ai bấm thử |

## 2. Đối chiếu màn hình (bản gốc) với dữ liệu thật

Dữ liệu thật lấy từ `GET /api/rooms`: `[{1, Phòng Sen, 6}, {2, Phòng Trúc, 10}, {3, Phòng Mai, 20}]`, xem `evidence/truoc-api-rooms.png`.

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Số phòng | 6 thẻ | 3 phòng (từ dữ liệu) | `truoc-danh-sach-phong.png`, `truoc-api-rooms.png` |
| 2 | Tên phòng thẻ 1 | Phòng Họp Sao Mai | Phòng Sen | `truoc-danh-sach-phong.png` và `GET /api/rooms` |
| 3 | Tên phòng thẻ 2 | Phòng Hội Thảo Titan, nhưng bấm đặt thì form hiện **Phòng Trúc** | Phòng Trúc ở cả thẻ lẫn form | `truoc-form-the-2.png` |
| 4 | Tên phòng thẻ 3 | Phòng Sáng Tạo, nhưng form hiện **Phòng Mai** | Phòng Mai | `truoc-form-the-3.png` |
| 5 | Sức chứa thẻ 2 / thẻ 3 | 20 người / 12 người | 10 người / 20 người | `truoc-danh-sach-phong.png` và `GET /api/rooms` |
| 6 | Thẻ 4 "Phòng Điều Hành": bấm đặt | Form hiện **Phòng Sen** nhưng request gửi `roomId: "4"`. Bấm Đặt phòng thì **server chết** (`FOREIGN KEY constraint failed`), trang không báo gì | Phòng này không tồn tại nên không được có thẻ | `truoc-form-the-4.png`, `truoc-sap-the-4.png`, `truoc-server-crash.log` |
| 7 | Thẻ 5, 6 (Họp Nhanh, Tập Huấn) | Giống thẻ 4: gửi `roomId` 5 và 6, server chết | Không tồn tại | `truoc-sap-the-5.png`, `truoc-sap-the-6.png` |
| 8 | "x lịch hôm nay" | 3 / 5 / 0 / 2 / 1 / 2 | API không trả trường này. Thực tế hôm nay (11/12) không phòng nào có lịch (lịch seed rơi vào 14 và 15/12) | `truoc-danh-sach-phong.png`, `server/db.js` |
| 9 | Ảnh phòng | Ảnh tải từ `lh3.googleusercontent.com` (link ảnh của mockup Stitch) | API không có ảnh, nên không hiện | `truoc-danh-sach-phong.png` (ảnh vỡ vì sandbox chặn host đó) |
| 10 | Người dùng ở header | "Nguyễn Minh Anh · Quản lý vận hành" kèm avatar | Không có API người dùng; app đặt lịch dưới tên `Nam` | `truoc-danh-sach-phong.png`, `BookingForm.jsx` (`owner: 'Nam'`) |
| 11 | Phụ đề | "Chọn phòng họp phù hợp và đặt lịch nhanh chóng" | Chữ mẫu của mockup, không được yêu cầu | `truoc-danh-sach-phong.png` |

**Nguyên nhân "chọn Phòng Điều Hành, bấm đặt thì hệ thống chết":** thẻ hardcode `id: 4`. `BookingForm` đặt state `roomId = "4"`, nhưng `<select>` chỉ có option 1–3 nên trình duyệt hiện option đầu (Phòng Sen) trong khi state vẫn là "4". POST gửi `roomId: "4"`, SQLite từ chối vì khoá ngoại, và lỗi ném ra trong handler async không có `try/catch` làm tiến trình Node thoát.

Kết quả bấm thử từng thẻ ở bản gốc (`evidence/truoc-ket-qua.json`):

| Thẻ | Tên trên thẻ | Form hiện | roomId gửi đi | Kết quả |
|---|---|---|---|---|
| 1 | Phòng Họp Sao Mai | Phòng Sen | 1 | Đã đặt, **sai tên** |
| 2 | Phòng Hội Thảo Titan | Phòng Trúc | 2 | Đã đặt, **sai tên** |
| 3 | Phòng Sáng Tạo | Phòng Mai | 3 | Đã đặt, **sai tên** |
| 4 | Phòng Điều Hành | Phòng Sen | 4 | **Server chết** |
| 5 | Phòng Họp Nhanh | Phòng Sen | 5 | **Server chết** |
| 6 | Phòng Tập Huấn | Phòng Sen | 6 | **Server chết** |

## 3. Lời giao mới

Lời giao gồm đủ 4 ý: màn và tài liệu, phạm vi, nguồn dữ liệu, bên nào đúng khi mâu thuẫn. Nó cũng yêu cầu agent liệt kê phần không dựng.

```text
Sửa màn "Phòng họp" của dự án ex05/app (React + Vite; API Node ở server/index.js, cổng 5191).

1. MÀN VÀ TÀI LIỆU
- Màn cần sửa: "Phòng họp" — src/Rooms.jsx và phần header trong src/main.jsx.
- Tài liệu: docs/design/phong-hop-v2.png và phong-hop-v2.html CHỈ dùng tham khảo bố cục
  và kiểu dáng (lưới thẻ phòng, nút "Đặt phòng này").
- Mockup KHÔNG phải danh sách tính năng và KHÔNG phải nguồn dữ liệu. Mọi chữ, số, ảnh,
  tên người trong mockup là nội dung mẫu.

2. PHẠM VI — chỉ dựng đúng 2 thứ
- Danh sách phòng: mỗi thẻ hiện tên phòng và sức chứa.
- Nút "Đặt phòng này" trên mỗi thẻ: mở form Đặt phòng với ĐÚNG phòng đó được chọn sẵn.
Không đụng: MyBookings.jsx, server/, cơ sở dữ liệu, tính năng mới. BookingForm.jsx chỉ được
sửa nếu thật sự cần để chọn sẵn phòng.

3. NGUỒN DỮ LIỆU
- Danh sách phòng lấy từ GET /api/rooms (trả {id, name, capacity}). Không hardcode id, tên,
  sức chứa.
- Trường API không trả (ảnh phòng, "x lịch hôm nay", tên/chức danh/ảnh người dùng ở
  header...) thì KHÔNG hiển thị — không bịa, không chép từ mockup.
- Có trạng thái đang tải và thông báo lỗi khi gọi API thất bại.

4. KHI MÂU THUẪN, BÊN NÀO ĐÚNG
- Dữ liệu API đúng hơn mockup: mockup có 6 phòng mà API có 3 thì hiện 3; tên khác nhau
  thì dùng tên API.
- Lời giao này đúng hơn mockup về phạm vi: thứ gì mockup có mà lời giao không yêu cầu thì
  không dựng.
- Nếu gặp mâu thuẫn khác không nằm ở trên: dừng và hỏi, không tự chọn.

KIỂM TRA TRƯỚC KHI BÁO XONG ("build thành công" chưa đủ)
- Chạy npm run server và npm run dev.
- So số thẻ, tên, sức chứa trên màn với curl localhost:5191/api/rooms.
- Bấm "Đặt phòng này" ở TỪNG phòng: ô Phòng của form phải hiện đúng tên phòng vừa bấm;
  bấm Đặt phòng phải thấy "Đã đặt phòng"; server không chết.

BÁO CÁO GỒM
a) Danh sách file đã sửa.
b) Bảng: id phòng (API) | tên trên thẻ | tên trong ô Phòng của form | kết quả đặt.
c) Danh sách phần có trong mockup mà KHÔNG dựng, kèm lý do.
d) Lỗi thấy được ngoài phạm vi nhưng không sửa.
Không commit.
```

## 4. Giao ở hội thoại mới: agent làm gì

Lời giao được đưa cho một agent **mới, không có ngữ cảnh** của cuộc điều tra ở mục 2. Ngoài lời giao, agent chỉ được biết đường dẫn thư mục dự án.

**File agent sửa** (diff đã kiểm, đúng phạm vi):
- `src/Rooms.jsx`: bỏ mảng `ROOMS` hardcode. Màn giờ `fetch('/api/rooms')`, có trạng thái "Đang tải danh sách phòng..." và "Không tải được danh sách phòng". Mỗi thẻ chỉ còn tên, sức chứa và nút "Đặt phòng này".
- `src/main.jsx`: xoá khối `user-box` (tên, chức danh, avatar mẫu).
- Không đụng `BookingForm.jsx`, `MyBookings.jsx`, `server/`, CSS. Prop `initialRoomId` có sẵn đã đủ để chọn sẵn phòng.

**Phần mockup KHÔNG dựng** (agent tự liệt kê, mình đã đối chiếu lại):

| Phần trong mockup | Lý do không dựng |
|---|---|
| 6 phòng mẫu (Sao Mai, Titan, Sáng Tạo, Điều Hành, Họp Nhanh, Tập Huấn) | API chỉ có 3 phòng với tên khác; dữ liệu API thắng |
| Ảnh phòng | API không trả |
| Nhãn "x lịch hôm nay" | API không trả; số trong mockup là bịa |
| Tên, chức danh, avatar người dùng ở header | Không có API người dùng |
| Logo, menu "Lịch đặt phòng"/"Tổng quan", tiêu đề "Phòng họp v2" | Ngoài phạm vi; header giữ thanh điều hướng sẵn có |
| Phụ đề "Chọn phòng họp phù hợp…" | Chữ mẫu, không được yêu cầu |
| Material icons, font Be Vietnam Pro, Tailwind | Chỉ là kiểu dáng; dùng CSS sẵn có của dự án |

## 5. Kiểm lại sau khi sửa (tự chạy, không dựa vào báo cáo của agent)

Mình xoá `data.db` để seed lại dữ liệu sạch, chạy `npm run server` và `npm run dev`, rồi bấm thử từng thẻ bằng Playwright + Chromium.

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Số phòng | 3 thẻ | 3 phòng | `sau-danh-sach-phong.png`, `sau-api-rooms.png` |
| 2 | Tên và sức chứa | Sen 6, Trúc 10, Mai 20 | Sen 6, Trúc 10, Mai 20 | `sau-danh-sach-phong.png` và `GET /api/rooms` |
| 3 | Bấm đặt ở Phòng Sen | Form chọn sẵn Phòng Sen, báo "Đã đặt phòng" | Như vậy | `sau-form-the-1.png`, `sau-ket-qua-the-1.png` |
| 4 | Bấm đặt ở Phòng Trúc | Form chọn sẵn Phòng Trúc, báo "Đã đặt phòng" | Như vậy | `sau-form-the-2.png`, `sau-ket-qua-the-2.png` |
| 5 | Bấm đặt ở Phòng Mai | Form chọn sẵn Phòng Mai, báo "Đã đặt phòng" | Như vậy | `sau-form-the-3.png`, `sau-ket-qua-the-3.png` |
| 6 | Lịch ghi vào DB đúng phòng | `room_id` lần lượt 1, 2, 3 | Khớp phòng đã bấm | `sau-bang-bookings.txt` |
| 7 | Server sau 3 lần đặt | Vẫn trả 200 | Không chết | `sau-ket-qua.json` (`api_con_song: true`) |
| 8 | API tắt | Màn báo "Không tải được danh sách phòng" | Có thông báo lỗi | `sau-api-tat-bao-loi.png` |
| 9 | Ảnh, số lịch, avatar mẫu | Không còn | Không hiện | `sau-danh-sach-phong.png` |
| 10 | `vite build` | Thành công | Thành công | Chạy tay, xuất ra thư mục tạm |

## 6. Ngoài phạm vi: đã thấy nhưng chưa sửa (cần giao riêng)

1. **Server chết khi nhận `roomId` không tồn tại.** Lỗi ở `server/index.js`: `INSERT` không có `try/catch`, nên bất kỳ client nào gửi POST sai cũng làm sập API. Màn mới không còn đường để gửi id sai, nhưng lỗi gốc vẫn còn.
2. **`BookingForm.jsx`:**
   - Hardcode mặc định `roomId: '1'`.
   - `fetch('/api/rooms')` không xử lý lỗi.
   - POST không gửi header `content-type`.
   - Nút "Đặt phòng" trên thanh điều hướng giữ lại phòng của lần bấm trước, vì `selectedRoomId` trong `main.jsx` không được reset.
3. **CSS thừa:** `.room-image`, `.user-box`, `.rooms-subtitle`.
4. **API trả danh sách rỗng:** màn trống trơn, không có thông báo.

## 7. Bài học

- Mockup là **hình**, không phải **đặc tả**. Lời giao phải nói rõ: dữ liệu lấy từ đâu, dựng những gì, và khi mâu thuẫn thì bên nào thắng.
- "Build thành công" chỉ chứng minh code biên dịch được. Muốn biết sản phẩm đúng hay sai phải **bấm thử từng trường hợp** và **đối chiếu với dữ liệu thật**.
- Yêu cầu agent liệt kê phần *không* dựng giúp lộ ra những chỗ nó đã định chép từ mockup.
- Không tin báo cáo của agent: phải tự chạy lại và đọc diff.
