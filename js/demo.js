// Nội dung tĩnh dành riêng cho bản xem trước. Không phải dữ liệu vận hành.
const examples = {
  stops: [
    ['HX','Ngã tư Hàng Xanh','Bình Thạnh','52 150 30'],
    ['DT','Đinh Tiên Hoàng','Quận 1','03 18 36'],
    ['BT','Bến Thành','Quận 1','52 109 152'],
    ['DH','Đại học Quốc Gia','Thủ Đức','52 55 603'],
    ['SG','Cầu Sài Gòn','Bình Thạnh','52 150 91'],
    ['CL','Chợ Lớn','Quận 5','01'],
    ['HN','Hàm Nghi','Quận 1','01 52'],
    ['MK','Nguyễn Thị Minh Khai','Quận 1','52'],
    ['TV','Tân Vạn','Bình Dương','150'],
    ['CNC','Khu Công Nghệ Cao','Thủ Đức','30'],
    ['MT','Bến xe Miền Tây','Bình Tân','33'],
    ['ST','Suối Tiên','Thủ Đức','33']
  ].map(([id,name,address,lines])=>({id,name,address,lines})),
  routes: [
    ['01','Nội đô','BT HN CL','CL HN BT'],
    ['52','Trường học','BT HN MK DT HX SG DH','DH SG HX DT MK HN BT'],
    ['150','Liên tỉnh','BT HX SG TV','TV SG HX BT'],
    ['30','Liên quận','CL HX CNC','CNC HX CL'],
    ['33','Liên quận','MT HX ST','ST HX MT']
  ].map(([id,category,out,back])=>({id,code:id,category,outboundStopIds:out.split(' '),inboundStopIds:back.split(' ')})),
  guide: [
    ['green','Di chuyển xanh','Đi xe buýt – Lựa chọn|xanh cho Sài Gòn hiện đại','sunset','Bắt đầu từ một chuyến đi quen thuộc để làm quen với xe buýt và tìm cách kết hợp đi bộ mỗi ngày.',[
      ['Chọn một hành trình quen thuộc','Thử đi từ nhà đến nơi học tập hoặc làm việc.','Tìm trạm ở cả hai đầu hành trình.','Đối chiếu chiều đi và chiều về trước khi khởi hành.'],
      ['Kết hợp đi bộ','Chọn lối đi có vỉa hè và điểm sang đường phù hợp.','Dành thời gian cho đoạn đi bộ từ trạm đến điểm hẹn.'],
      ['Duy trì thói quen','Rủ bạn bè cùng thử một tuyến xe.','Ghi lại tên trạm để dễ nhận ra trong lần đi sau.']]],
    ['start','Hướng dẫn đi xe buýt','Hướng dẫn đi xe buýt|cho người mới','day','Bài hướng dẫn giúp bạn làm quen với việc chọn tuyến, lên xe và chuyển tuyến tại TP. Hồ Chí Minh.',[
      ['Chuẩn bị trước khi đi','Xác định điểm đi và điểm đến.','Tra cứu mã tuyến và thứ tự các trạm.','Xem trước điểm cần chuyển tuyến, nếu có.'],
      ['Cách lên xe và thanh toán','Đến trạm đúng hướng và kiểm tra mã xe.','Chờ hành khách xuống hết rồi lên xe theo thứ tự.','Hỏi nhân viên về cách thanh toán vé trên tuyến.'],
      ['Một số lưu ý quan trọng','Giữ lối lên xuống thông thoáng.','Nhường chỗ cho người cần ghế ưu tiên.','Báo hiệu cho tài xế trước trạm cần xuống.'],
      ['Cách chuyển tuyến','Đối chiếu tên trạm xuống với điểm đón của chặng sau.','Kiểm tra hướng chạy trên biển trạm trước khi lên xe tiếp theo.']]],
    ['stop','Mẹo & Tiện ích','Cách tìm trạm xe buýt|gần bạn','rear','Phân biệt hai trạm cùng tên nằm ở hai phía của một con đường.',[
      ['Nhìn biển trạm','Kiểm tra tên trạm và các mã tuyến đi qua.','Tìm điểm cuối của chiều xe bạn muốn đi.'],
      ['Đối chiếu trạm kế tiếp','Mở danh sách trạm theo chiều đi.','Kiểm tra xem trạm tiếp theo có nằm trên đường đến điểm hẹn không.']]],
    ['tips','Kinh nghiệm thực tế','Văn hóa khi|đi xe buýt','blue','Một vài thói quen nhỏ giúp chuyến đi thoải mái hơn cho mọi người.',[
      ['Khi chờ xe','Xếp hàng tại trạm.','Để khoảng trống cho hành khách xuống xe.'],
      ['Trong suốt chuyến đi','Đặt ba lô gọn gàng.','Dùng tai nghe khi nghe nhạc và giữ âm lượng vừa phải.']]],
    ['ticket','Giá vé & Thanh toán','Chuẩn bị vé|trước khi lên xe','city','Cách đọc thông tin vé và chuẩn bị cho từng chặng của hành trình.',[
      ['Kiểm tra thông tin tuyến','Tìm mục giá vé tham khảo ở chi tiết tuyến.','Xác nhận giá và phương thức thanh toán với đơn vị vận hành.'],
      ['Khi chuyển tuyến','Hỏi nhân viên về phạm vi sử dụng của vé.','Giữ vé đến khi kết thúc hành trình.']]]
  ],
  news: [
    ['city','Hạ tầng','Mạng lưới xe buýt|và nhịp sống đô thị','day','Những trạm dừng kết nối trường học, khu dân cư và nơi làm việc như thế nào?', 'Trên cùng một con đường, mỗi trạm dừng có thể phục vụ một nhu cầu khác nhau. Trạm gần trường đông vào đầu buổi học, còn trạm cạnh khu văn phòng đón người đi làm vào cuối ngày.', 'Khi đọc sơ đồ tuyến, hãy chú ý cả chặng đi bộ. Một trạm có lối tiếp cận thuận tiện có thể phù hợp hơn một điểm dừng nằm bên kia đường lớn.'],
    ['green','Giao thông xanh','Giao thông xanh|cho thành phố','gold','Xe buýt có thể trở thành một phần của hành trình hằng ngày, từ chuyến đi học buổi sáng đến lần hẹn bạn cuối tuần.', 'Thử hình dung một tuyến phố nơi người đi bộ có thể tới trạm qua những vỉa hè liền mạch. Một mái che, một ghế chờ và một bảng tuyến dễ đọc giúp hành khách mới tự tin hơn trong chuyến đi đầu tiên.', 'Để kết hợp xe buýt và đi bộ, người đi xe cần biết nên xuống ở trạm nào, đi tiếp theo hướng nào và có phải băng qua đường hay không.'],
    ['line','Tuyến xe','Khám phá thành phố|từ cửa sổ xe buýt','blue','Cùng nhìn lại những con đường quen thuộc từ một góc nhìn khác.', 'Hành trình qua hàng cây, những ngã tư và khu chợ có thể kể một câu chuyện về thành phố. Mỗi lần xe dừng lại là một cơ hội để nhận ra một địa điểm mới.', 'Hãy chọn trước điểm dừng cho chuyến đi về và lưu ý chiều xe ở hai bên đường.'],
    ['sign','Dịch vụ & Vé','Đọc thông tin|trên biển trạm','rear','Tên trạm, mã tuyến và hướng đi là những thông tin cần đối chiếu khi chờ xe.', 'Một trạm có thể phục vụ nhiều tuyến cùng lúc. Hãy kiểm tra mã tuyến trên bảng phía trước xe và tên bến cuối.', 'Nếu chưa chắc về điểm xuống hoặc giá vé, bạn có thể hỏi nhân viên trên xe.'],
    ['stop','Hạ tầng','Điều gì làm nên|một trạm chờ thuận tiện?','sunset','Từ bóng mát đến lối lên xe, từng chi tiết nhỏ đều ảnh hưởng tới trải nghiệm chờ xe.', 'Một khoảng đứng rộng giúp người chờ quan sát xe tới và dành chỗ cho người vừa xuống.', 'Bảng thông tin đặt ở tầm mắt giúp hành khách đối chiếu mã xe và hướng đi.']
  ],
  destinations: [
    ['landmark','Kiến trúc','Landmark 81','landmark','Tòa tháp bên sông Sài Gòn là một điểm nhấn trên đường chân trời thành phố.','Bình Thạnh','SG HX'],
    ['post','Di tích – Lịch sử','Bưu điện Thành phố','post','Mặt tiền màu vàng, những ô cửa vòm và không gian bên trong là những nét đặc trưng của công trình.','Quận 1','DT BT'],
    ['palace','Di tích – Lịch sử','Dinh Độc Lập','palace','Khám phá kiến trúc, khoảng sân rộng và những hàng cây ngay giữa trung tâm thành phố.','Quận 1','MK BT'],
    ['market','Mua sắm','Chợ Bến Thành','city','Khu chợ giữa trung tâm thành phố với nhiều gian hàng, món ăn và quà lưu niệm.','Quận 1','BT HN']
  ]
}
