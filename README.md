# Informatics Hub – Kho học liệu số Tin học

![Tin học 10](https://img.shields.io/badge/Tin%20học-10-6654D9) ![Python](https://img.shields.io/badge/Python-Xâu%20kí%20tự-087F77) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-24292f) ![Firebase](https://img.shields.io/badge/Database-Firebase-FFCA28)

Kho học liệu mở rộng cho các khối 10, 11, 12. Học liệu hiện có phục vụ tự học, củng cố và vận dụng kiến thức sau tiết học môn Tin học 10, bộ sách **Kết nối tri thức với cuộc sống**, Bài 24–25 (SGK trang 119–126).

## Thêm học liệu mới

**[+ Đăng tải file HTML](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/library-admin.html#form)** — đăng nhập giáo viên, chọn file HTML độc lập tối đa 350 KB, xem thử, điền thông tin rồi chọn Công khai hoặc Bản nháp. Chỉ giáo viên được cấp quyền mới có thể đăng tải. Cần áp dụng Firestore Rules hiện hành.

## Kho học liệu công khai

Trang chủ hỗ trợ tìm kiếm và lọc học liệu theo khối lớp. Giáo viên được cấp quyền có thể thêm, sửa, ẩn hoặc xóa học liệu bổ sung qua **[Quản lý kho học liệu](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/library-admin.html)**. Hỗ trợ liên kết HTTPS và HTML độc lập tối đa 350 KB; HTML được lưu trong Firestore, hiển thị trong iframe cách ly. Không tải dữ liệu học sinh lên kho công khai. Cần áp dụng Firestore Rules mới để bật tính năng. HTML tương thích chuẩn Hub v1 có thể gửi điểm và tiến độ; HTML thường và liên kết dùng tự báo hoàn thành.

## Giao học liệu theo lớp

Giáo viên tạo lớp và lượt giao, học sinh nhập mã lượt giao, lớp, STT và mã cá nhân nếu đã được cấp. Không cần Google cho học sinh (Firebase Anonymous). Kết quả nằm ở `assignments/{code}/students/{stt}`. Giáo viên xem theo lớp, lượt giao và ma trận tiến độ.

## Truy cập nhanh

| Sản phẩm | Học trực tuyến | Bản ngoại tuyến |
|---|---|---|
| Trang chủ Informatics Hub | **[Mở trang chủ](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/)** | — |
| Bài 24 – Xâu kí tự | **[Học Bài 24](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/Hoc_lieu_Bai24.html)** | [Tải HTML trên GitHub](https://github.com/dtdt001/hoc-lieu-tin-hoc-10/raw/refs/heads/main/offline/Bai24.html) |
| Bài 25 – Một số lệnh làm việc với xâu kí tự | **[Học Bài 25](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/Hoc_lieu_Bai25.html)** | [Tải HTML trên GitHub](https://github.com/dtdt001/hoc-lieu-tin-hoc-10/raw/refs/heads/main/offline/Bai25.html) |
| Không gian giáo viên | **[Quản lý kết quả](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/teacher.html)** | — |

> Để tải học liệu, có thể sử dụng nút **Tải HTML** ngay trên trang chủ hoặc nút **Tải học liệu** trong từng bài. Nếu trình duyệt mở mã nguồn thay vì tải tệp, chọn lưu trang dưới dạng HTML hoặc tải từ giao diện GitHub.

## Nội dung và mục đích sư phạm

| Học liệu | Nội dung trọng tâm | Mục đích |
|---|---|---|
| String Explorer – Bài 24 | Cấu trúc xâu, chỉ số, độ dài, tính bất biến, duyệt xâu, toán tử `in` | Khám phá mối quan hệ giữa chỉ số và kí tự, phân biệt chỉ số với giá trị, dự đoán kết quả mã lệnh |
| String Workshop – Bài 25 | Tìm xâu con, `find()`, `split()`, `join()` | Thử nghiệm các thao tác xử lí xâu và vận dụng vào tình huống thực tế |

## Tính năng

- Hai học liệu độc lập, có liên kết chuyển bài, giao diện thích ứng máy tính và điện thoại.
- Mô phỏng trực quan, câu hỏi dự đoán, bài tập, phản hồi và tự đánh giá.
- Tính điểm, lưu tiến độ trên trình duyệt, xuất/nhập tệp tiến độ JSON.
- Giáo viên đăng nhập Google; học sinh dùng xác thực Anonymous và mã tham gia.
- Trang giáo viên: thống kê, tìm kiếm, lọc theo lớp/bài/trạng thái và xuất CSV.
- Bản HTML ngoại tuyến độc lập, không cần cài đặt phần mềm.

## Hướng dẫn sử dụng

****Học sinh:** Vào join.html, nhập mã lượt giao, lớp, STT và mã cá nhân nếu có. Tự học ngoài lượt giao lưu cục bộ.n kết bài học, đăng nhập Google nếu muốn đồng bộ, nhập lớp, khám phá các trạm và hoàn thành bài tự đánh giá. Nếu học ngoại tuyến, tải HTML về máy, mở bằng trình duyệt và xuất tiến độ JSON để sao lưu. Khi học trực tuyến trở lại, đăng nhập rồi nhập tệp tiến độ.

**Giáo viên:** Mở không gian giáo viên, đăng nhập bằng tài khoản đã được cấp quyền, làm mới dữ liệu, lọc kết quả và xuất CSV. Chỉ tài khoản được cấp quyền mới có thể đọc kết quả của học sinh.

## Cấu trúc mã nguồn

```text
hoc-lieu-tin-hoc-10/
├── index.html
├── Hoc_lieu_Bai24.html
├── Hoc_lieu_Bai25.html
├── offline/
│   ├── Bai24.html
│   └── Bai25.html
├── teacher.html
├── teacher.js
├── cloud.js
├── firestore.rules
└── README.md
```

## Quản trị và triển khai

- [GitHub Pages – Cài đặt xuất bản](https://github.com/dtdt001/hoc-lieu-tin-hoc-10/settings/pages)
- [Firebase Authentication](https://console.firebase.google.com/project/hoclieutinhoc10/authentication/providers)
- [Cloud Firestore](https://console.firebase.google.com/project/hoclieutinhoc10/firestore)
- [Firestore Rules – Mã nguồn](https://github.com/dtdt001/hoc-lieu-tin-hoc-10/blob/main/firestore.rules)
- [Firestore Rules – Console](https://console.firebase.google.com/project/hoclieutinhoc10/firestore/rules)

Để triển khai, sử dụng GitHub Pages từ nhánh `main`, thư mục gốc. Bật đăng nhập Google và Anonymous, thêm tên miền `dtdt001.github.io` vào Authorized domains, tạo Firestore và áp dụng `firestore.rules`. Giáo viên có thể tự đăng ký bằng Google; không xác minh nghề nghiệp thực tế. Không công khai dữ liệu học sinh hoặc khóa tài khoản dịch vụ.

## Phạm vi và lưu ý

- Mô phỏng lệnh Python, không phải trình thông dịch Python đầy đủ.
- Điểm là kết quả tự đánh giá phía trình duyệt, không dùng làm điểm kiểm tra chính thức.
- Giáo viên quản lý sĩ số, danh sách tên và tùy chọn mã cá nhân.
- Bản ngoại tuyến không tự đồng bộ Firebase; lưu cục bộ phụ thuộc trình duyệt.
- Các tính năng trực tuyến cần kiểm thử đăng nhập, phân quyền, lưu và đọc dữ liệu thực tế sau cấu hình.

---
Informatics Hub · Kho học liệu số Tin học THPT

## Chuẩn HTML Hub v1

Tải [hub-demo.html](hub-demo.html) làm mẫu rồi đăng tải như học liệu HTML độc lập. Khi có lượt giao, trang cha nhận thông điệp từ iframe cách ly:

```js
window.parent.postMessage({type:'INFORMATICS_HUB_PROGRESS',version:1,progress:50,score:75,done:false},'*');
```

- progress: số nguyên 0–100; score: số nguyên 0–100 hoặc null; done: boolean, true chỉ khi progress=100.
- Trang cha gửi INFORMATICS_HUB_INIT kèm version, progress, score, done khi tải; học liệu tự phục hồi trạng thái tương ứng. INFORMATICS_HUB_SAVED xác nhận sau khi Firestore lưu thành công.
- Chỉ nhận thông điệp từ iframe học liệu hiện tại. Không gửi mã cá nhân, UID, Firebase config hoặc thông tin học sinh vào iframe. HTML phải độc lập, không yêu cầu mạng ngoài.
- Đây là điểm tự đánh giá phía máy khách, không dùng làm điểm thi chính thức. Không tự chuyển đổi học liệu cũ. Cần Publish Rules mới và kiểm thử thực tế.

## Quản lý danh sách và phiên bản (V2)

- Quản lý lớp: nhập CSV/TSV hoặc .xlsx tối đa 5 MB, đọc trang tính đầu tiên ngay trên trình duyệt, xác nhận danh sách trước khi lưu. Không hỗ trợ .xls hoặc workbook mã hóa. Trình duyệt cần hỗ trợ DecompressionStream deflate-raw để đọc XLSX nén.
- Mỗi lần sửa hoặc ẩn học liệu bổ sung, lưu bản trước đó tại `resources/{id}/versions/{vid}` trong cùng transaction. Chỉ chủ sở hữu đọc lịch sử; bản lưu không chỉnh sửa. Có thể khôi phục 50 phiên bản gần nhất hoặc nhân bản thành bản nháp riêng.
- Lượt giao tham chiếu học liệu hiện hành, chưa khóa theo phiên bản. Sửa/khôi phục ảnh hưởng nội dung của lượt giao cũ; ẩn học liệu khiến lượt giao không mở được. Nên nhân bản khi cần giữ nội dung cũ cho học sinh.
- Cần Publish Firestore Rules mới để sửa/khôi phục học liệu có lịch sử. Chưa kiểm thử Firestore Emulator hoặc tài khoản thực tế.
