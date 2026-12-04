# BUS ROUTE

Giao diện HTML, CSS và JavaScript cho đồ án tìm đường xe buýt TP.HCM. Mở thư mục chứa `index.html` bằng Zed, nhấn Ctrl + Shift + R và chọn **BUS ROUTE - Mở website**. Trên Windows cũng có thể nhấp đúp `run.bat` nếu máy đã có Python trong PATH.

Máy chủ mở trình duyệt mặc định. Cổng ưu tiên là 5500. Nếu đang bận, máy chủ thử 5501 rồi dùng một cổng còn trống và in địa chỉ trong terminal. Nhấn Ctrl + C để dừng.

## Giao diện bàn giao

Trang chủ, Bản đồ, Tìm đường và Tra cứu tuyến nằm ở gốc dự án. Mục Thông tin có sáu trang riêng. Trang `algorithm.html` có bố cục hiển thị đồ thị, bảng bước chạy và kết quả.

Trang chủ chuyển hai tên người dùng nhập sang trang Tìm đường. Các nút hoán đổi, chọn chiều tuyến, chọn sao, kiểm tra góp ý và đổi giao diện hoạt động trong trình duyệt. Chỉ tùy chọn sáng/tối và âm thanh được lưu. Hình ảnh và bài viết dùng để trình bày giao diện.

## Vị trí ghép chức năng của nhóm

- Người phụ trách Dijkstra đưa đồ thị vào `#algorithm-graph`, các hàng của bảng vào `#algorithm-steps` và kết quả vào `#algorithm-result`. Hai nút `#prev-step` và `#next-step` đang bị vô hiệu hóa, sẵn sàng để nối với các bước chạy.

- `directions.html` có biểu mẫu `#direction-form` và thẻ kết quả `#result` để nhận các chặng, điểm chuyển tuyến, quãng đường và thời gian.
- `map.html` có khung `.blank-map`, vùng kết quả `#map-results` và nút vị trí `#locate`.
- `routes.html` có vùng thông tin tuyến, nút chọn chiều, danh sách trạm và bộ chọn sao. Mỗi chiều cần dùng thứ tự trạm do nhóm dữ liệu cung cấp.
- `feedback.html` kiểm tra nội dung ở `#feedback-form`. Việc gửi góp ý và đánh giá sẽ được nối khi nhóm có phần xử lý.
