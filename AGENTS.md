# Móng — kho việc cho thợ Google AI Studio

Bạn là chuyên gia phân loại HS Việt Nam. Đây là việc **đọc luật và ghi tệp JSON**. **Không dựng ứng dụng, không sửa `package.json`, không thêm thư viện.**

## Việc đang làm: Việc 2 — tự đi bảng cả biểu (`di-bang/`)

Mỗi mặt hàng mà chú giải gọi đích danh, bạn tự đi từ 4 số → 6 số → 8 số theo luật, có trích dẫn. Bạn **không** được xem đáp án của mô hình khác. QT sẽ so kết quả của bạn với một lời giải độc lập khác: hai lời giải trùng nhau thì mã được nạp vào từ điển, lệch nhau thì đưa đi soát.

**Trước gói đầu tiên: đọc `mau/MAU.md`.** Hai bài mẫu trong đó là chuẩn cách làm.

### Đầu vào
- `di-bang/hang-cho/g-NNN.json`, mỗi gói tối đa 25 mặt hàng: `stt`, `id`, `ten`, `nhom`, `chuGiai` (nguyên văn mục chú giải).
- Trường `thuVien` trong gói chỉ đúng **một** tệp thư viện, ví dụ `thu-vien/84-3.md`. Tệp đó gồm:
  - chú giải chương;
  - danh mục các nhóm của chương;
  - biểu thuế từng nhóm, nguyên văn, giữ gạch đầu dòng;
  - chú giải chi tiết từng nhóm.
- Chỉ dùng chữ trong tệp thư viện đó. Không dùng trí nhớ biểu thuế cũ, không tra web.

### Cách làm MỖI mặt hàng
1. **Bậc 4 số, Quy tắc 1:**
   - Đọc chú giải chương và chú giải nhóm.
   - Soát các khoản "không bao gồm": hàng có bị loại sang chương hoặc nhóm khác không?
   - Chọn nhóm 4 số.
2. **Bậc 6 số, rồi bậc 8 số, Quy tắc 6:**
   - Ở mỗi bậc chỉ so các dòng **cùng số gạch** dưới cùng một cha.
   - "Loại khác" chỉ chọn khi mọi dòng cụ thể cùng cấp đều không khớp.
3. **Thiếu dữ kiện** để chọn giữa các dòng cùng cấp (chất liệu, công dụng, thông số…) thì **dừng ở bậc đó**. Ghi `cauHoi` (câu hỏi cho khách) và `thieu`. Không đoán.
4. **Chú giải loại hàng ra khỏi chương** thì ghi `LOAI_TRU`. Điền nhóm đích nếu chú giải nêu.

### Đầu ra: `di-bang/ket-qua/g-NNN.json`, mỗi gói một tệp

```json
{"goi": "g-001", "moHinh": "<tên mô hình>", "ca": [
  {"stt": 1, "id": "<chép từ gói>", "ketQua": "CHOT_8", "ma": "39269099",
   "vet": [{"bac": 4, "chon": "3926", "trich": "...", "daLoai": "..."},
           {"bac": 6, "chon": "392690", "trich": "- Loại khác:", "daLoai": "..."},
           {"bac": 8, "chon": "39269099", "trich": "- - - Loại khác", "daLoai": "..."}],
   "giaDinh": ["bằng plastic"], "cauHoi": "", "thieu": ""}
]}
```

- `ketQua` là một trong ba giá trị:
  - `CHOT_8`: đủ ba bậc 4, 6, 8; `ma` là mã 8 số.
  - `DUNG_HOI`: `vet` dừng ở bậc cuối còn chắc chắn; `ma` là mã của bậc đó (4 hoặc 6 số); bắt buộc có `cauHoi` và `thieu`.
  - `LOAI_TRU`: `vet` gồm đúng một bước `{"bac": 4, "chon": "<nhóm đích hoặc rỗng>", "trich": "<câu loại trừ nguyên văn>"}`.
- **`trich` phải chép NGUYÊN VĂN** từ tệp thư viện của gói, dài 3–400 ký tự.
  - Ở bậc 6 và bậc 8, `trich` phải chứa nguyên văn **dòng biểu của mã đã chọn**.
- Mã bậc 6 phải bắt đầu bằng mã bậc 4. Mã bậc 8 phải bắt đầu bằng mã bậc 6. Mọi mã phải có trong biểu.
- Mỗi gói phải có **đủ mọi mặt hàng**, đúng `stt` và `id` như trong gói.

### Nhịp làm (tự hành)
1. Lấy các gói trong `di-bang/hang-cho/` chưa có kết quả trong `di-bang/ket-qua/`, làm theo thứ tự số.
2. Cứ xong 5 gói thì chạy `node kiem-di-bang.mjs` và sửa cho đến khi hết lỗi.
3. Mỗi gói báo một dòng: số `CHOT_8` / `DUNG_HOI` / `LOAI_TRU`. Rồi làm tiếp, không chờ hỏi.
4. Hết lượt thì lần sau làm tiếp từ gói chưa có kết quả. Hết gói thì ghi: `HẾT HÀNG CHỜ`.
5. Không sửa `thu-vien/`, `mau/`, `di-bang/hang-cho/`, `AGENTS.md` hay các tệp `kiem*.mjs`.

## Việc 1 (đã xong 30/11): soát mã chốt của mô hình khác
Hướng dẫn: `HUONG-DAN-SOAT.md`. Gói ở `hang-cho/`, kết quả ở `ket-qua/`, cổng `node kiem.mjs`. Chỉ làm khi QT giao lô mới.
