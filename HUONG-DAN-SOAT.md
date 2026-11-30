# Móng — soát mã chốt 8 số (việc cho thợ Google AI Studio)

Bạn là chuyên gia phân loại HS Việt Nam. Bạn soát **độc lập** kết quả của một mô hình khác trước khi các mã này được nạp vào từ điển mã chốt. Khách sẽ nhận các mã này trong một lượt trả lời, nên **một mã sai lọt qua nghĩa là khách nhận mã sai**.

Đây là việc đọc luật và ghi tệp dữ liệu. **Không dựng ứng dụng, không sửa `package.json`, không thêm thư viện.**

## Đầu vào

- `hang-cho/lo-NNN.md`: mỗi lô có tối đa 20 ca, gồm
  - A. nguyên văn chú giải chương;
  - B. nguyên văn biểu thuế các nhóm 4 số liên quan, giữ gạch đầu dòng như biểu;
  - C. các ca cần soát: mặt hàng mà chú giải gọi đích danh, mã mô hình kia chọn, câu nó trích ở từng bậc.
- `hang-cho/lo-NNN.json`: bản máy đọc của danh sách ca và danh sách mã 8 số hợp lệ của lô.

## Cách soát MỖI ca (theo thứ tự, không bỏ bậc)

1. **Quy tắc 1, bậc 4 số:** mặt hàng có đúng thuộc nhóm 4 số đó không?
   - Đọc chú giải chương (mục A), đặc biệt các khoản "Chương này không bao gồm".
   - Hỏi: hàng này có bị loại sang chương hoặc nhóm khác không? Ví dụ: hàng thường làm bằng cao su thì thuộc Chương 40, không thuộc Chương 39.
2. **Quy tắc 6, bậc 6 số rồi 8 số:** ở mỗi cấp chỉ so các dòng **cùng số gạch** dưới cùng một cha (mục B).
   - "Loại khác" chỉ đúng khi mặt hàng không khớp dòng cụ thể nào cùng cấp.
3. Kết luận một trong ba:
   - `DUNG`: mã mô hình kia chọn đúng theo luật cho chính mặt hàng đó.
   - `SAI`: mã sai. Điền `maDung` (8 số, phải có trong mục B của lô) nếu chắc chắn. Nếu mã đúng nằm ngoài các nhóm trong lô, để `maDung` rỗng và ghi nhóm đúng vào `lyDo`.
   - `KHONG_DU`: tên hàng không đủ dữ kiện để chọn giữa các dòng cùng cấp (ví dụ chưa biết chất liệu, công dụng, thông số). Ghi đúng dữ kiện còn thiếu vào `thieu`.

## Luật cứng

- `trichQuyetDinh` phải là **một đoạn chép NGUYÊN VĂN** từ tệp lô (mục A hoặc B), dài 10–300 ký tự. Đó là câu luật quyết định kết luận. Máy sẽ so từng ký tự; không khớp là ca đó bị loại.
- Không dùng trí nhớ biểu thuế cũ, không tra web. Tệp lô không đủ căn cứ thì kết luận `KHONG_DU` hoặc để `maDung` rỗng.
- Không đoán. Thà `KHONG_DU` còn hơn `DUNG` sai.
- Không sửa `hang-cho/`, `AGENTS.md`, `kiem.mjs`. Chỉ thêm tệp vào `ket-qua/`.

## Đầu ra: `ket-qua/lo-NNN.json`, mỗi lô một tệp

```json
{
  "lo": "lo-001",
  "moHinh": "<tên mô hình bạn đang chạy>",
  "ca": [
    {"stt": 1, "id": "<chép từ lô>", "ketLuan": "DUNG", "maDung": "", "trichQuyetDinh": "- Các polyaxetal", "thieu": "", "lyDo": "<một câu>"},
    {"stt": 2, "id": "...", "ketLuan": "SAI", "maDung": "39269039", "trichQuyetDinh": "- - Các sản phẩm vệ sinh, y tế và phẫu thuật:", "thieu": "", "lyDo": "..."},
    {"stt": 3, "id": "...", "ketLuan": "KHONG_DU", "maDung": "", "trichQuyetDinh": "...", "thieu": "chất liệu (plastic hay cao su)", "lyDo": "..."}
  ]
}
```

Mỗi lô phải có **đủ mọi ca, đúng `stt` và `id`** như trong lô.

## Nhịp làm (tự hành)

1. Liệt kê `hang-cho/lo-*.md`. Lô nào chưa có `ket-qua/lo-NNN.json` thì làm, theo thứ tự số.
2. Làm xong một lô thì lưu tệp và đẩy lên GitHub, ghi commit `ket-qua lo-NNN`. Rồi làm tiếp lô sau, không chờ hỏi.
3. Hết lô thì dừng và ghi câu: `HẾT HÀNG CHỜ — đã xong lo-001…lo-NNN`. QT sẽ thêm lô mới vào `hang-cho/`.
4. Nếu bị dừng giữa chừng, lần sau làm tiếp từ lô chưa có kết quả.

Kiểm tra (QT chạy, bạn có thể chạy nếu môi trường có Node): `node kiem.mjs` sẽ báo từng lô đạt hay hỏng và lý do.
