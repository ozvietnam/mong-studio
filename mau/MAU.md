# Bài mẫu đi bảng (QT làm tay, 30/11) — đọc kỹ trước khi làm gói đầu tiên

Hai ca dưới đây làm đủ từng bậc. Ca 1 chốt được 8 số. Ca 2 phải dừng lại hỏi vì thiếu dữ kiện. Mọi câu trong `trich` đều chép nguyên văn từ `thu-vien/39-1.md`.

---

## Ca 1 — "Móng tay nhân tạo" (chú giải [nhom:3926:ct:16]: "(13) Móng tay nhân tạo.")

**Bậc 4 số (Quy tắc 1).**
- Đọc chú giải chương 39: không khoản nào loại móng tay nhân tạo ra khỏi chương.
- Chú giải chi tiết nhóm 39.26 gọi đích danh mặt hàng này tại mục (13).
- Có nghĩ tới nhóm 33.04 (chế phẩm trang điểm, làm móng) nhưng loại: móng tay nhân tạo là sản phẩm (vật), không phải chế phẩm.
- Chọn `3926`, trích dòng nhóm: "Các sản phẩm khác bằng plastic và các sản phẩm bằng các vật liệu khác của các nhóm từ 39.01 đến 39.14".

**Bậc 6 số (Quy tắc 6, chỉ so các dòng một gạch dưới 39.26).** Các dòng cùng cấp:
- `392610` - Đồ dùng trong văn phòng hoặc trường học: không phải.
- `392620` - Hàng may mặc và đồ phụ trợ may mặc: không phải.
- `392630` - Phụ kiện lắp vào đồ nội thất, trên thân xe: không phải.
- `392640` - Tượng nhỏ và các đồ trang trí khác: không phải. Móng tay nhân tạo đeo lên người, không phải tượng hay đồ trang trí đặt bày.
- Không dòng cụ thể nào khớp, nên chọn `392690` "- Loại khác:".

**Bậc 8 số (chỉ so các dòng hai gạch dưới 3926.90).** Các dòng cùng cấp:
- phao lưới (`39269010`);
- quạt (`39269020`);
- sản phẩm vệ sinh, y tế (`3926903`);
- thiết bị an toàn (`3926904`);
- sản phẩm công nghiệp (`3926905`);
- dụng cụ cho gia cầm ăn (`39269060`);
- tấm thẻ trình bày nữ trang, chuỗi hạt, phom giày (`3926908`).

Không dòng nào khớp, nên vào `3926909` "- - Loại khác:". Trong nhánh này so tiếp các dòng ba gạch: chứa ngũ cốc, vỏ viên nhộng, khóa và móc treo. Cũng không khớp, nên chọn `39269099` "- - - Loại khác".

**Giả định:** làm bằng plastic. Nếu làm bằng kim loại hay vật liệu khác thì không thuộc Chương 39.

```json
{"stt": 1, "id": "nhom:3926:ct:16#móng tay nhân tạo", "ketQua": "CHOT_8", "ma": "39269099",
 "vet": [
  {"bac": 4, "chon": "3926", "trich": "Các sản phẩm khác bằng plastic và các sản phẩm bằng các vật liệu khác của các nhóm từ 39.01 đến 39.14", "daLoai": "Chú giải chi tiết 39.26 gọi đích danh mục (13); không phải chế phẩm nhóm 33.04 vì là vật."},
  {"bac": 6, "chon": "392690", "trich": "- Loại khác:", "daLoai": "Không phải đồ văn phòng (392610), may mặc (392620), phụ kiện nội thất (392630), tượng/đồ trang trí (392640)."},
  {"bac": 8, "chon": "39269099", "trich": "- - - Loại khác", "daLoai": "Không thuộc các dòng hai gạch cụ thể của 3926.90; trong '- - Loại khác:' không phải chứa ngũ cốc, vỏ nhộng, khóa/móc."}
 ],
 "giaDinh": ["bằng plastic"], "cauHoi": "", "thieu": ""}
```

---

## Ca 2 — "Polyetylen dạng hạt nguyên sinh" (ví dụ dừng hỏi)

**Bậc 4 số.** Dòng nhóm 39.01 "Các polyme từ etylen, dạng nguyên sinh" khớp. Chọn `3901`.

**Bậc 6 số.** Các dòng một gạch tách nhau theo **trọng lượng riêng**:
- `390110` "- Polyetylen có trọng lượng riêng dưới 0,94:"
- `390120` "- Polyetylen có trọng lượng riêng từ 0,94 trở lên"

Tên hàng không cho biết trọng lượng riêng, nên không chọn được. **Dừng ở bậc 6 số** và hỏi đúng dữ kiện đó. Không đoán, không tự chọn dòng phổ biến.

```json
{"stt": 2, "id": "(ví dụ)", "ketQua": "DUNG_HOI", "ma": "3901",
 "vet": [
  {"bac": 4, "chon": "3901", "trich": "Các polyme từ etylen, dạng nguyên sinh", "daLoai": "Hàng là polyetylen dạng nguyên sinh."}
 ],
 "giaDinh": [], "cauHoi": "Polyetylen này có trọng lượng riêng dưới 0,94 hay từ 0,94 trở lên?", "thieu": "trọng lượng riêng"}
```

---

## Điều rút ra từ hai mẫu

1. Ở mỗi bậc, ghi vào `daLoai` các dòng **cùng số gạch** đã xét và lý do loại. Không so với dòng khác cấp.
2. "Loại khác" chỉ được chọn sau khi mọi dòng cụ thể cùng cấp đều không khớp.
3. Dòng cấp 7 số (ví dụ `3926909` "- - Loại khác:") là bước trung gian. Trong `vet` chỉ ghi các bậc 4, 6, 8. Lý do đi qua dòng trung gian thì ghi vào `daLoai`.
4. Thiếu dữ kiện thì dừng đúng ở bậc đó, ghi `cauHoi` cho khách và `thieu`.
5. Mặt hàng mà chú giải chương hoặc chú giải nhóm loại sang chương khác thì ghi `LOAI_TRU` (xem AGENTS.md).
