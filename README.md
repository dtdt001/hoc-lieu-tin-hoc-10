# Informatics Hub – Kho học liệu số Tin học

![Tin học 10](https://img.shields.io/badge/Tin%20học-10-6654D9) ![Python](https://img.shields.io/badge/Python-Xâu%20kí%20tự-087F77) ![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-24292f) ![Firebase](https://img.shields.io/badge/Database-Firebase-FFCA28)

Kho học liệu mở rộng cho các khối 10, 11, 12. Học liệu hiện có phục vụ tự học, củng cố và vận dụng kiến thức sau tiết học môn Tin học 10, bộ sách **Kết nối tri thức với cuộc sống**, Bài 24–25 (SGK trang 119–126).

## Thêm học liệu mới

**[+ Đăng tải file HTML](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/library-admin.html#form)** — đăng nhập giáo viên, chọn file HTML độc lập tối đa 350 KB, xem thử, điền thông tin rồi chọn Công khai hoặc Bản nháp. Chỉ giáo viên được cấp quyền mới có thể đăng tải. Cần áp dụng Firestore Rules hiện hành.

## Kho học liệu công khai

Trang chủ hỗ trợ tìm kiếm và lọc học liệu theo khối lớp. Giáo viên được cấp quyền có thể thêm, sửa, ẩn hoặc xóa học liệu bổ sung qua **[Quản lý kho học liệu](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/library-admin.html)**. Hỗ trợ liên kết HTTPS và HTML độc lập tối đa 350 KB; HTML được lưu trong Firestore, hiển thị trong iframe cách ly. Không tải dữ liệu học sinh lên kho công khai. Cần áp dụng Firestore Rules mới để bật tính năng. Học liệu bổ sung chưa tự tích hợp chấm điểm và đồng bộ tiến độ Informatics Hub.

## QR giao học liệu theo giáo viên

Mỗi tài khoản giáo viên đã được cấp quyền có một QR và liên kết cố định tại [Không gian giáo viên](https://dtdt001.github.io/hoc-lieu-tin-hoc-10/teacher.html). Học sinh mở liên kết có tham số teacher, đăng nhập Google và học Bài 24 hoặc 25; kết quả được lưu riêng tại teachers/{teacherUID}/results/{studentUID}_{lesson}. Giáo viên chỉ đọc kết quả của mình. Học liệu bổ sung chưa tích hợp chấm điểm; tiến độ cũ không tự gán cho giáo viên. Cần áp dụng Rules mới và kiểm thử thực tế.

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
- Đăng nhập Google và đồng bộ kết quả qua Firebase khi đã cấu hình đầy đủ.
- Trang giáo viên: thống kê, tìm kiếm, lọc theo lớp/bài/trạng thái và xuất CSV.
- Bản HTML ngoại tuyến độc lập, không cần cài đặt phần mềm.

## Hướng dẫn sử dụng

**Học sinh:** Mở liên kết bài học, đăng nhập Google nếu muốn đồng bộ, nhập lớp, khám phá các trạm và hoàn thành bài tự đánh giá. Nếu học ngoại tuyến, tải HTML về máy, mở bằng trình duyệt và xuất tiến độ JSON để sao lưu. Khi học trực tuyến trở lại, đăng nhập rồi nhập tệp tiến độ.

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

Để triển khai, sử dụng GitHub Pages từ nhánh `main`, thư mục gốc. Bật đăng nhập Google, thêm tên miền `dtdt001.github.io` vào Authorized domains, tạo Firestore và áp dụng `firestore.rules`. Cấp quyền giáo viên bằng document `teachers/{UID}` với trường `active` kiểu boolean, giá trị `true`, trong Firebase Console. Không công khai dữ liệu học sinh hoặc khóa tài khoản dịch vụ.

## Phạm vi và lưu ý

- Mô phỏng lệnh Python, không phải trình thông dịch Python đầy đủ.
- Điểm là kết quả tự đánh giá phía trình duyệt, không dùng làm điểm kiểm tra chính thức.
- Lớp học do học sinh tự nhập; chưa có danh sách lớp được xác thực.
- Bản ngoại tuyến không tự đồng bộ Firebase; lưu cục bộ phụ thuộc trình duyệt.
- Các tính năng trực tuyến cần kiểm thử đăng nhập, phân quyền, lưu và đọc dữ liệu thực tế sau cấu hình.

---
Informatics Hub · Kho học liệu số Tin học THPT
