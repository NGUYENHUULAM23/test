# Luyện ngữ pháp tiếng Anh · Business English

Trang web luyện tập gồm 56 bài, 472 câu hỏi có giải thích tiếng Việt, chia theo 3 chương:

1. Giao tiếp nơi công sở (21 bài)
2. Viết email & thư thương mại (15 bài)
3. Đàm phán & ngữ pháp nâng cao (20 bài)

## Các file

| File | Nội dung |
|---|---|
| `index.html` | Giao diện trang web |
| `data.js` | Toàn bộ bài học và câu hỏi (sửa file này để thêm bài) |

## Đưa lên GitHub Pages

1. Tạo repository mới (Public), ví dụ `luyen-ngu-phap-tieng-anh`.
2. **Add file → Upload files** → kéo `index.html`, `data.js`, `README.md` vào → **Commit changes**.
3. **Settings → Pages** → Source: **Deploy from a branch** → Branch **main**, thư mục **/(root)** → **Save**.
4. Sau 1–2 phút, trang chạy tại `https://<tên-tài-khoản>.github.io/luyen-ngu-phap-tieng-anh/`

## Thêm câu hỏi

Mở `data.js`, tìm bài cần thêm, chèn một dòng vào mảng `q`:

```js
// Trắc nghiệm: đáp án đúng để ĐẦU TIÊN, trang tự xáo trộn
["She ___ here since 2020.", ["has worked", "works", "worked", "is working"], "since + mốc → hiện tại hoàn thành."],
// Điền từ: nhiều đáp án chấp nhận thì ngăn cách bằng |
["I haven't finished ___.", "yet", "yet đứng cuối câu phủ định."],
```

## Đặt mật khẩu (tuỳ chọn)

Mở trang, bấm F12 → Console, gõ `sha256("matkhau").then(console.log)`, chép chuỗi kết quả vào dòng `const PASSWORD_SHA256 = "";` trong `index.html`.
Lưu ý: repository public thì ai cũng xem được mã nguồn, mật khẩu chỉ chặn người xem thông thường.
