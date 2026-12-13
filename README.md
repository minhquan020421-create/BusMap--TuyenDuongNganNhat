# BUS ROUTE · Giao diện TP. Hồ Chí Minh

Mở thư mục chứa `index.html` trong Zed trên Windows. Nhấn **Ctrl + Shift + R** rồi chọn **BUS ROUTE - Mở website**, hoặc nhấp đúp `run.bat`. Máy chủ cần Python 3 và tự chọn cổng khác nếu cổng 5500 đang bận.

Bạn cũng có thể mở trực tiếp `index.html` hoặc chạy thủ công trong terminal của dự án.

```powershell
python -m http.server 5500 --bind 127.0.0.1
```

Mở [BUS ROUTE](http://127.0.0.1:5500/). Dừng máy chủ bằng Ctrl+C. Nếu cổng đang dùng, thay 5500 bằng 5501 trong lệnh và đường dẫn. Không cần npm hay tải thêm tài nguyên.

## 12 trang theo bộ ảnh đã duyệt

| Ảnh | Trang | Đường dẫn minh họa |
|---|---|---|
| 01 | Trang chủ | [index.html](index.html) |
| 02 | Tìm đường | [directions.html](directions.html) |
| 03 | Trạm gần đây | [nearby.html](nearby.html) |
| 04 | Tuyến xe | [routes.html](routes.html) |
| 05 | Cẩm nang | [guide.html](guide.html) |
| 06 | Tin tức | [news.html](news.html) |
| 07 | Địa điểm | [destinations.html](destinations.html) |
| 08 | Giới thiệu | [about.html](about.html) |
| 09 | Chi tiết tuyến | [route-detail.html?id=52](route-detail.html?id=52) |
| 10 | Hướng dẫn đi xe | [guide-detail.html?id=start](guide-detail.html?id=start) |
| 11 | Bài viết | [news-detail.html?id=green](news-detail.html?id=green) |
| 12 | Khám phá địa điểm | [destination-detail.html?id=market](destination-detail.html?id=market) |

## Cấu trúc và giới hạn

- Bản giao diện tĩnh này chạy độc lập từ thư mục gốc. Trang chủ là `index.html`.
- `css/tokens.css`, `css/fonts.css`, `css/motion.css` và `js/ui.js` kế thừa bộ công cụ của gói bàn giao. `css/site.css` và `css/responsive.css` quy định bố cục và tương tác theo thiết bị.
- `js/common.js` chứa khung trang, biểu mẫu, cài đặt và các hàm hiển thị chung. `js/icons.js` nhúng các symbol SVG có tiền tố riêng để hoạt động khi mở tệp trực tiếp. `js/app.js` khởi tạo từng trang. `js/transport.js` và `js/editorial.js` hiển thị nội dung. `js/demo.js` tách riêng dữ liệu minh họa.
- Mã trạm, tuyến, hai chiều và thông tin địa điểm là ví dụ trình bày, có thể khác dữ liệu của nhóm. Không dùng để lập hành trình thực tế. Bài mẫu và hình ảnh không phải thông báo chính thức.
- Hình trong `assets/images` thuộc danh mục bàn giao. Ảnh Bưu điện và Dinh Độc Lập kích thước nhỏ chỉ dùng ở thẻ. Các ảnh xe và đường phố thay cho ảnh lớn còn thiếu. Logo, icon, đồ họa và 8 âm thanh lấy từ bộ tài nguyên được cung cấp.
- Phông [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) và [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) được lưu tại `assets/fonts` kèm giấy phép OFL. Không có yêu cầu mạng tới dịch vụ phông chữ khi chạy.
- Chọn biểu tượng người dùng để bật âm thanh hoặc chỉnh âm lượng. Mặc định tắt và 25%. Chỉ lưu ba tùy chọn theme, sound, volume trong localStorage với tiền tố `bus-route:`. Không tự xin vị trí hay lưu dữ liệu đánh giá.

## Giao diện chờ nhóm kết nối

Ba trang Tìm đường, Trạm gần đây và Chi tiết tuyến có vùng `#map`. Nhóm bản đồ có thể thay phần tử con `.waiting` khi tích hợp. Giao diện này không khởi tạo bản đồ, xin quyền vị trí hoặc tính lộ trình.

Nếu nhóm dùng các điểm kết nối đề xuất, cung cấp `window.BusRouteHooks` trước khi `js/common.js` được thực thi trên từng trang. Các hàm trả dữ liệu có thể trả Promise. Mã trạm và tuyến trong URL và sự kiện dùng chuỗi. Dữ liệu của nhóm cần được chuyển sang dạng hiển thị tại mô-đun của nhóm.

| Trường hoặc hàm | Dữ liệu giao diện nhận hoặc gửi |
|---|---|
| stops | Danh sách có id, name, address và routeIds tùy chọn. Truyền [] nếu không có trạm. |
| routes | Danh sách có id, code, name, category, outboundStopIds, inboundStopIds. Có thể thêm distanceKm, operatingHours, fareVnd, description. Cần cung cấp trên trang chi tiết. |
| onRoutes() | Tùy chọn, trả mảng cho trang danh sách. Từ chối Promise để hiển thị lỗi. |
| onSearch({fromStopId,toStopId}) | Trả status no-path, error hoặc success kèm segments. Mỗi chặng có routeId, stopIds hoặc boardingStopId và alightingStopId. Các trường tổng tùy chọn gồm transferCount, totalDistanceKm, estimatedMinutes, estimatedFareVnd. |
| onRequestLocation() | Chỉ gọi sau khi nhấn nút. Trả status denied, unavailable, empty, error hoặc success kèm stops đã sắp xếp và distanceMeters nếu có. |
| onReview({routeId,stars,content}), onFeedback({content}) | Chỉ xác nhận đã gửi khi nhận được {status:'success'}. Không có hàm thì báo đang chờ tích hợp. |
| onSwap(), onRouteSelect(id), onDirectionChange(direction), onThemeChange(theme) | Thông báo thao tác cho nhóm. Chiều đi là outbound, chiều về là inbound. |

Không chuyển trực tiếp dữ liệu minh họa sang dịch vụ thật. Khi ghép hệ thống, thay cả hai danh sách và các gợi ý trạm tại trang địa điểm bằng dữ liệu đã xác minh. Không có kết quả tìm đường tự tạo, giờ xe trực tiếp, gửi nhận xét lên mạng hoặc cơ chế đăng nhập trong bản bàn giao này.
