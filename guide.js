/* Chỉ dẫn ngay trên bản demo: khoanh đúng chỗ cần bấm, tự sang việc kế khi người xem làm xong.
   Lớp này nằm ngoài demo, chỉ đọc giao diện trong khung; web O-Bee không bị sửa.
   Một việc = [chỗ cần khoanh, lời nhắc, giá trị mẫu]. Chỗ cần khoanh viết dạng "loại:tên":
   b nút · r dòng>nút (bỏ trống dòng: dòng đầu bấm được) · k nút đồng ý của hộp hỏi lại · t tab · g bộ chọn CSS để bấm
   f trường có nhãn · a ô có aria-label · i ô có chữ gợi ý · u tệp đính kèm · m mã 6 số · e bộ chọn CSS để nhập
   c phần tử có đúng chữ này để bấm · x chữ · w dòng|chữ phải có: chỉ để xem. Giá trị mẫu bắt đầu bằng "!" thì ghi đè giá trị đang có. */
window.GUIDE=(function(){
const ma=['m:','Nhập mã 6 số trong ứng dụng xác thực. Ở demo, 6 số nào cũng được.','123456'];
const duyet=(nut,xem)=>[['r:>'+nut,'Bấm con dấu '+nut+' ở dòng đang chờ bạn.'],...xem,['b:'+nut,'Đồng ý thì bấm '+nut+'.'],['k:','Xác nhận lại quyết định.'],ma];
const khong=(mo,nut,lyDo)=>[['r:>'+mo,'Bấm con dấu '+mo+' để mở hồ sơ.'],...(mo=='Duyệt hồ sơ'?[['t:Quyết định của bạn','Mở tab Quyết định của bạn.']]:[]),[mo=='Duyệt hồ sơ'?'e:#cash-review-comment':'e:textarea','Nhập lý do. Trả về hoặc từ chối thì bắt buộc có lý do.',lyDo],['b:'+nut,'Bấm '+nut+'.'],['k:','Xác nhận lại quyết định.'],ma];
const chon=(k,ten,cap)=>['e:[data-testid=cash-route-approver-'+k+']','Chọn người duyệt cho cấp '+cap+'. Cấp này có nhiều người giữ vai trò nên bạn phải chọn.',ten];
const BP=chon('dept_head','Mai Thị Thảo','Trưởng bộ phận'),CEO=chon('ceo','Nguyễn Văn An','CEO');
const G={
'1':[[['b:Tạo đề xuất mới','Bấm Tạo đề xuất mới.'],['f:Loại đề xuất','Chọn loại đề xuất.','!Thanh toán khoản chi'],['f:Nội dung đề xuất','Nhập nội dung đề xuất.','Mua máy chiếu cho phòng họp Sales'],BP,CEO,['a:Danh mục thu chi','Chọn danh mục trước.','Mua sắm tài sản'],['a:Khoản thu / chi','Rồi chọn khoản mục trong danh mục đó.','Mua sắm thiết bị CNTT'],['i:Diễn giải chi tiết','Ghi lý do của khoản này.','Máy chiếu Full HD x 1'],['a:Số tiền','Nhập số tiền.','18500000'],['b:Gửi phê duyệt','Đủ các ô có dấu * thì bấm Gửi phê duyệt.'],['w:Mua máy chiếu|Chờ duyệt','Đề xuất nằm ở dòng đầu, trạng thái Chờ duyệt. Demo hiện nội dung mẫu đã ghi, kể cả khi bạn nhập khác.']]],
'2':[[...duyet('Duyệt hồ sơ',[['t:Lịch sử phê duyệt','Xem ai đã được chọn duyệt từng cấp.']]),['x:Đã duyệt đề xuất','Đã ghi chữ ký. Đề xuất sang Kế toán trưởng.']]],
'3':[[['r:>Duyệt hồ sơ','Bấm con dấu Duyệt hồ sơ.'],['a:Nguồn tiền của khoản 1','Chọn nguồn tiền cho khoản 1. Mỗi nguồn hiện kèm số dư.','Trụ sở chính'],['a:Nguồn tiền của khoản 2','Chọn nguồn tiền cho khoản 2.','Trụ sở chính'],['b:Duyệt hồ sơ','Đủ nguồn cho mọi khoản thì bấm Duyệt hồ sơ.'],['k:','Xác nhận lại quyết định.'],ma,['x:Đã duyệt đề xuất','Đề xuất đã có nguồn tiền và sang CFO.']]],
'4':[[...duyet('Duyệt hồ sơ',[['x:Quỹ tiền mặt - Trụ sở chính','Nguồn tiền đã được Kế toán trưởng chọn.']]),['x:Đã duyệt đề xuất','Đề xuất sang CEO.']]],
'5':[[...duyet('Duyệt hồ sơ',[['t:Lịch sử phê duyệt','Ba cấp trước đã duyệt.']]),['x:Đã duyệt đề xuất','Đã duyệt đủ bốn cấp. Hệ thống tạo phiếu chi.']]],
'6':[[['r:Mua máy chiếu>Xem chi tiết','Phiếu chi do hệ thống tạo. Bấm hình con mắt để xem.'],['x:19,700,000','Hai khoản cùng nguồn tiền nên gom vào một phiếu.']]],
'7':[[['r:Mua máy chiếu>Xác nhận thực hiện thu / chi','Bấm Xác nhận thực hiện thu / chi.'],['f:Phương thức giao dịch','Kiểm tra phương thức: tiền mặt hoặc chuyển khoản.'],['f:Ngày giao dịch thực tế','Kiểm tra ngày giao dịch, mặc định là hôm nay.'],['u:','Đính file xác minh. Demo không gửi tệp đi đâu.','phieu-chi-ky-nhan.png'],['b:Xác nhận thực hiện','Bấm Xác nhận thực hiện.'],['k:','Xác nhận đã giao dịch.'],['w:Mua máy chiếu|Chờ giao dịch','Thủ quỹ đã xác nhận nên nút mờ đi. Phiếu vẫn Chờ giao dịch và số dư chưa đổi, tới khi người đề nghị xác nhận.']]],
'8':[[['r:Mua máy chiếu>Xác nhận đã nhận / đã nộp','Bấm dấu tích Xác nhận đã nhận / đã nộp.'],['u:','Đính biên nhận hoặc ảnh. Demo không gửi tệp đi đâu.','bien-nhan-tien.png'],['b:Tôi đã nhận tiền','Đã cầm tiền thì bấm Tôi đã nhận tiền.'],['k:','Xác nhận lần nữa.'],['w:Mua máy chiếu|Hoàn thành','Đủ hai xác nhận: phiếu hoàn thành, số dư nguồn đổi.']]],
'9':[[['r:Mua máy chiếu>Xem chi tiết','Bấm hình con mắt.'],['t:Lịch sử xác nhận','Mở tab Lịch sử xác nhận.'],['x:Phạm Thị Lan','Thấy đủ hai xác nhận: Thủ quỹ và người đề nghị, kèm file.']]],
'10':[[['b:Tạo đề xuất mới','Bấm Tạo đề xuất mới.'],['f:Loại đề xuất','Chọn Hoàn ứng.','!Hoàn ứng'],['f:Mã tạm ứng gốc cần hoàn','Chọn khoản tạm ứng đã hoàn thành.','Cần Thơ'],BP,CEO,['a:Tiền thực tế','Nhập số đã chi thật.','!8200000'],['x:Chênh lệch','Chi ít hơn tạm ứng nên phải nộp lại phần dư.'],['b:Gửi phê duyệt','Bấm Gửi phê duyệt.'],['w:Hoàn ứng|Chờ duyệt','Hoàn ứng đi đủ bốn cấp duyệt như đề xuất thường.']]],
'E1':[[['r:Mua văn phòng phẩm>Thu hồi','Chưa ai duyệt nên còn rút lại được. Bấm Thu hồi.'],['k:','Xác nhận thu hồi.'],['w:Mua văn phòng phẩm|Nháp','Đề xuất đã về Nháp, sửa rồi gửi lại được.']],[['r:Mua văn phòng phẩm>Hủy đề xuất','Bấm thùng rác để hủy.'],['e:textarea','Nhập lý do hủy.','Đã mua chung với đơn khác.'],['b:Hủy đề xuất','Bấm Hủy đề xuất.'],['w:Mua văn phòng phẩm|Đã hủy','Đề xuất đã hủy, không mở lại được.']]],
'E2':[[...khong('Duyệt hồ sơ','Yêu cầu chỉnh sửa','Bổ sung danh sách khách mời.'),['x:Đã trả','Đề xuất đã trả về người đề nghị.']],[['r:Tiếp đối tác>Chỉnh sửa','Bấm bút chì để sửa đề xuất bị trả về.'],['a:Số tiền','Sửa lại số tiền.','!5800000'],['t:So sánh thay đổi (Trước & Sau khi sửa)','Xem bản cũ và bản mới cạnh nhau.'],['t:Chỉnh sửa nội dung & khoản mục','Quay lại tab chỉnh sửa.'],BP,CEO,['b:Gửi lại phê duyệt (Duyệt từ đầu)','Gửi lại. Đề xuất duyệt lại từ cấp đầu.'],['k:','Xác nhận gửi lại.'],['w:Tiếp đối tác|Chờ duyệt','Vòng duyệt mới bắt đầu.']],[...duyet('Duyệt hồ sơ',[['t:Lịch sử phê duyệt','Vòng trước vẫn còn trong lịch sử.']]),['x:Đã duyệt đề xuất','Cấp đầu đã duyệt lại.']]],
'E3':[[...khong('Duyệt hồ sơ','Từ chối','Khoản tài trợ chưa có trong kế hoạch ngân sách năm.'),['x:Đã từ chối đề xuất','Hệ thống chuyển đề xuất sang Từ chối.']],[['w:Tài trợ hội thao|Từ chối','Người đề nghị thấy đề xuất đã Từ chối.'],['r:Tài trợ hội thao>Xem chi tiết','Bấm hình con mắt.'],['t:Lịch sử phê duyệt','Mở tab Lịch sử phê duyệt.'],['x:chưa có trong kế hoạch','Lý do từ chối nằm ở đây.']]],
'E4':[[['r:>Duyệt hồ sơ','Bấm con dấu Duyệt hồ sơ.'],['x:nhưng chỉ còn','Khoản chi lớn hơn số dư của nguồn tiền.'],['b:Duyệt hồ sơ','Thử bấm Duyệt hồ sơ.'],['k:','Xác nhận lại quyết định.'],ma,['x:không đủ số dư','Hệ thống chặn. Đề xuất giữ nguyên ở cấp cuối.']]],
'E5':[[['r:Sửa máy in>Xác nhận đã nhận / đã nộp','Người đề nghị đã nghỉ việc. Thủ quỹ bấm dấu tích để xác nhận thay.'],['u:','Đính file xác minh.','bien-nhan-tien.png'],['b:Tôi đã nhận tiền','Bấm Tôi đã nhận tiền.'],['k:','Xác nhận lần nữa.'],['w:Sửa máy in|Hoàn thành','Phiếu hoàn thành, không còn treo.']]],
'E6':[[['r:Mua máy chiếu>Xác nhận thực hiện thu / chi','Bấm Xác nhận thực hiện thu / chi.'],['b:Xác nhận thực hiện','Bấm Xác nhận thực hiện khi chưa đính file.'],['x:ít nhất một file','Hệ thống chặn và nêu chỗ thiếu.']]],
'S2':[[['r:>Duyệt hồ sơ','Bấm con dấu Duyệt hồ sơ.'],['b:Duyệt hồ sơ','Bấm Duyệt hồ sơ.'],['k:','Xác nhận lại quyết định.'],ma,['x:Đã duyệt đề xuất','Mã đúng thì quyết định mới được ghi.']]],
'S3':[[['r:Mua máy chiếu>In phiếu','Bấm hình máy in. Trình duyệt mở hộp in với Giấy đề nghị thanh toán theo mẫu của công ty.'],['w:Mua máy chiếu|Hoàn thành','Phiếu chi, phiếu thu in tương tự ở Bút toán Thu - Chi.']]],
'D1':[[['b:Tạo điều chỉnh quỹ','Bấm Tạo điều chỉnh quỹ.'],['f:Nguồn chuyển (Nguồn đi)','Chọn nguồn chuyển đi.','Trụ sở chính'],['f:Nguồn nhận (Nguồn đến)','Chọn nguồn nhận.','Chi nhánh'],['f:Số tiền điều chuyển','Nhập số tiền.','30000000'],['f:Thời gian mong muốn','Chọn ngày cần chuyển.','today'],['f:Lý do điều chuyển','Nhập lý do.','Bổ sung quỹ chi nhánh cho đợt chi cuối năm'],CEO,['b:Tạo & Gửi phê duyệt','Bấm Tạo & Gửi phê duyệt.'],['k:','Xác nhận gửi.'],['w:30,000,000|Chờ duyệt','Điều chỉnh ở Chờ duyệt.']]],
'D2':[[...duyet('Duyệt điều chuyển',[['t:Nguồn tiền','Xem số dư hai nguồn trước và sau khi chuyển.']]),['x:Đã duyệt điều chỉnh quỹ','Điều chỉnh sang CFO.']]],
'D3':[[...duyet('Duyệt điều chuyển',[]),['x:Đã duyệt điều chỉnh quỹ','Điều chỉnh sang CEO.']]],
'D4':[[...duyet('Duyệt điều chuyển',[]),['w:30,000,000|Chờ điều chuyển','Đủ ba cấp duyệt. Kế toán thanh toán chuyển tiền.']]],
'D5':[[['r:30,000,000>Xác nhận đã điều chuyển','Bấm Xác nhận đã điều chuyển.'],['x:Dự kiến sau chuyển','Xem số dư dự kiến của hai nguồn.'],['f:Ngày điều chuyển thực tế','Kiểm tra ngày đã chuyển tiền.'],['u:','Đính file xác minh.','uy-nhiem-chi.png'],['b:Xác nhận đã điều chuyển','Bấm Xác nhận đã điều chuyển.'],['k:','Xác nhận tiền đã chuyển.'],['w:30,000,000|Hoàn thành','Hệ thống ghi sổ, số dư hai nguồn đã đổi.']]],
'D6':[[['r:30,000,000>Xem chi tiết','Bấm hình con mắt.'],['t:Điều chuyển','Mở tab Điều chuyển.'],['x:Số dư trước','Nguồn đi giảm, nguồn đến tăng cùng một số tiền.']]],
'E8':[[...khong('Duyệt điều chuyển','Yêu cầu chỉnh sửa','Giảm số tiền, chỉ chuyển đủ cho tuần này.'),['x:Đã trả điều chỉnh quỹ','Điều chỉnh đã trả về người tạo.']],[['r:>Chỉnh sửa','Bấm bút chì.'],['f:Số tiền điều chuyển','Sửa lại số tiền.','!20000000'],CEO,['b:Gửi lại phê duyệt','Gửi lại. Duyệt lại từ Kế toán trưởng.'],['k:','Xác nhận gửi lại.'],['w:20,000,000|Chờ duyệt','Vòng duyệt mới bắt đầu.']]],
'E9':[[...khong('Duyệt điều chuyển','Từ chối','Quỹ nhận đang đủ tiền, chưa cần chuyển.'),['x:Đã từ chối điều chỉnh quỹ','Điều chỉnh kết thúc.']],[['r:30,000,000>Xem chi tiết','Người tạo bấm hình con mắt.'],['x:chưa cần chuyển','Lý do từ chối nằm trong lịch sử phê duyệt.']]],
'E7':[[['r:30,000,000>Hủy điều chỉnh','Không chuyển được tiền thì bấm thùng rác.'],['e:textarea','Nhập lý do hủy.','Đợt mua đã hoãn, không cần chuyển.'],['b:Hủy điều chỉnh','Bấm Hủy điều chỉnh.'],['w:30,000,000|Đã hủy','Điều chỉnh đã hủy, sổ quỹ không đổi.']]],
'C1':[[['b:Thêm khoản mục','Bấm Thêm khoản mục để xem biểu mẫu.'],['x:Tên khoản mục','Các ô có dấu * là bắt buộc.'],['b:Hủy','Demo chỉ xem, không lưu khoản mục mới. Bấm Hủy.'],['x:Khoản thu / Khoản chi','Danh mục thu chi, nguồn tiền, loại tiền nằm trong menu Quỹ tiền mặt → Danh mục.']]],
'C2':[[['x:Các cấp duyệt','Mỗi cấp duyệt theo Người hoặc Vai trò. Vai trò có nhiều người giữ thì người lập chọn một người.'],['x:Chọn nguồn tiền','Đúng một cấp của tuyến đề xuất chọn nguồn tiền.'],['x:Áp dụng cho','Đơn vị được tích dùng tuyến này; đơn vị khác dùng tuyến mặc định.'],['x:Mẫu in phiếu','Tải mẫu Excel về, sửa rồi tải lên nếu tuyến cần mẫu riêng.'],['g:[data-testid^=approval-route-item-]:not([aria-current])','Bấm tuyến Điều chỉnh quỹ.'],['x:Các cấp duyệt','Tuyến này không có cấp chọn nguồn tiền.']]],
'C3':[[['x:Bắt buộc chứng từ','Bật cho loại đề xuất nào thì loại đó phải đính chứng từ khi gửi.'],['x:Khóa kỳ','Chọn tháng đã kết thúc rồi bấm Khóa kỳ. Đã khóa thì không mở lại được.']]],
'C4':[[['b:Xếp hạng khoản mục','Bấm Xếp hạng khoản mục.'],['b:Ma trận chi tiết 12 tháng','Bấm Ma trận chi tiết 12 tháng.'],['b:Sổ chi tiết khoản Thu - Chi','Bấm Sổ chi tiết khoản Thu - Chi.'],['b:Sổ quỹ tiền mặt','Bấm Sổ quỹ tiền mặt.'],['e:.ant-select:has(.ant-select-selection-item[title*=" - "])','Chọn nguồn tiền cần xem.','!Trụ sở chính'],['x:Tồn quỹ lũy kế','Từng dòng thu, chi và tồn lũy kế của nguồn đó.']]]
};
/* ---------- Chức năng khác theo từng màn (man-hinh.js) ---------- */
const loc=(o,nhac,gt)=>['e:.ant-select:has(#cash-'+o+')',nhac,'!'+gt],TIM=['b:Tìm kiếm','Bấm Tìm kiếm.'],BOLOC=['b:Đặt lại','Bấm Đặt lại để bỏ mọi điều kiện.'];
const LUU=['b:Lưu thông tin','Bấm Lưu thông tin.'],TUYEN=['c:Tuyến Kho vận','Chọn Tuyến Kho vận ở danh sách bên trái.'],LUUT=['g:[data-testid=approval-route-save]','Bấm Lưu. Thay đổi chỉ có hiệu lực sau khi lưu.'],BACHAM=['g:[data-testid=approval-route-menu]','Bấm nút ba chấm.'];
Object.assign(G,{
'P1':[[['i:Mã đề xuất, nội dung','Nhập mã hoặc một phần nội dung.','Cần Thơ'],TIM,['w:Cần Thơ|','Danh sách chỉ còn đề xuất khớp từ khóa.'],BOLOC,loc('proposals-filter-type','Lọc theo loại đề xuất.','Tạm ứng'),loc('proposals-filter-status','Lọc thêm theo trạng thái.','Hoàn thành'),TIM,['w:Tạm ứng|Hoàn thành','Kết quả thỏa cả hai điều kiện.']]],
'P2':[[['r:Mua máy chiếu cho phòng họp>Xem chi tiết','Bấm hình con mắt.'],['x:Người xử lý hiện tại','Phần đầu cho biết ai đang giữ đề xuất.'],['t:Bút toán','Mở tab Bút toán để xem phiếu chi đã tạo.'],['t:Lịch sử phê duyệt','Mở tab Lịch sử phê duyệt.'],['x:Phạm Gia Linh','Từng cấp: ai duyệt, lúc nào, ý kiến gì.']]],
'P3':[[['b:Tạo đề xuất mới','Bấm Tạo đề xuất mới.'],['f:Loại đề xuất','Chọn loại đề xuất.','!Thanh toán khoản chi'],['f:Nội dung đề xuất','Nhập nội dung.','Mua ghế cho phòng họp Sales'],['a:Danh mục thu chi','Chọn danh mục.','Mua sắm tài sản'],['a:Khoản thu / chi','Chọn khoản mục.','Mua sắm nội thất'],['i:Diễn giải chi tiết','Ghi lý do.','Ghế xoay x 6'],['a:Số tiền','Nhập số tiền.','7200000'],['b:Lưu nháp','Chưa chọn người duyệt vẫn lưu được. Bấm Lưu nháp.'],['w:Mua ghế|Nháp','Đề xuất ở trạng thái Nháp, chỉ bạn nhìn thấy.']],
 [['r:Mua ghế>Gửi phê duyệt','Bấm hình máy bay giấy Gửi phê duyệt.'],['k:','Xác nhận gửi.'],['f:Nội dung đề xuất','Còn thiếu người duyệt nên hệ thống mở biểu mẫu.'],BP,CEO,['b:Gửi phê duyệt','Đủ người duyệt thì bấm Gửi phê duyệt.'],['w:Mua ghế|Chờ duyệt','Đề xuất đã gửi đi.']]],
'P4':[[['b:Tạo đề xuất mới','Bấm Tạo đề xuất mới.'],['f:Loại đề xuất','Chọn loại đề xuất.','!Thanh toán khoản chi'],['b:Thêm khoản mục','Bấm Thêm khoản mục để có dòng thứ hai.'],['x:(2 khoản)','Tổng cộng tự cộng số tiền của mọi khoản.'],['u:','Mỗi khoản có chứng từ riêng. Đính tệp cho khoản 2.','hoa-don-thiet-bi.png'],['b:Xóa dòng','Thừa khoản nào thì bấm thùng rác ở cuối dòng đó.'],['x:(1 khoản)','Đề xuất phải còn ít nhất một khoản.'],['b:Đóng','Bấm Đóng để thoát mà không lưu.']]],
'P5':[[['b:Tạo đề xuất mới','Bấm Tạo đề xuất mới.'],['f:Loại đề xuất','Chọn Thu tiền.','!Thu tiền'],['f:Nội dung đề xuất','Nhập nội dung.','Khách hàng nộp phí hỗ trợ kỹ thuật tháng 12'],BP,CEO,['a:Danh mục thu chi','Chỉ còn các danh mục khoản thu.','Doanh thu hoạt động'],['a:Khoản thu / chi','Chọn khoản thu.','Thu phí dịch vụ'],['i:Diễn giải chi tiết','Ghi lý do.','Phí hỗ trợ kỹ thuật'],['a:Số tiền','Nhập số tiền.','15000000'],['b:Gửi phê duyệt','Bấm Gửi phê duyệt.'],['w:Khách hàng nộp phí|Chờ duyệt','Duyệt xong, hệ thống tạo phiếu thu. Bạn nộp tiền, Thủ quỹ xác nhận.']]],
'P6':[[['g:.vxe-header--column.is--sortable .vxe-sort--desc-btn','Bấm mũi tên cạnh tên cột để sắp xếp.'],['g:.vxe-toolbar-custom-target','Bấm hình bánh răng để chọn cột hiển thị.'],['g:.vxe-table-custom--footer button:last-child','Tích cột cần xem, bỏ tích cột không cần, rồi bấm nút xác nhận.'],['e:.vxe-pager--sizes','Đổi số dòng mỗi trang ở đây.']]],
'A1':[[loc('approvals-filter-scope','Chọn Phạm vi. Mặc định là Chờ tôi duyệt.','Tất cả trong phạm vi'),loc('approvals-filter-step','Chọn cấp đang giữ hồ sơ.','CEO'),TIM,['w:|Nguyễn Văn An','Thấy hồ sơ nào đang chờ CEO.'],BOLOC,['i:Mã, nội dung, người đề nghị','Tìm theo tên người đề nghị cũng được.','Hồ Thị Yến'],TIM,['w:Hồ Thị Yến|','Các hồ sơ của Hồ Thị Yến đang chờ bạn.']]],
'A2':[[loc('approvals-filter-scope','Chọn Phạm vi Đã xử lý.','Đã xử lý'),TIM,['r:>Xem chi tiết','Bấm hình con mắt.'],['t:Lịch sử phê duyệt','Mở tab Lịch sử phê duyệt.'],['x:Lê Thu Hà','Quyết định và ý kiến của bạn còn nguyên trong lịch sử.']]],
'A3':[[['r:Tiếp đối tác Hải Phòng>Từ chối','Bấm hình cấm Từ chối.'],['e:#cash-review-comment','Con trỏ vào sẵn ô ý kiến. Nhập lý do, bắt buộc.','Chưa có danh sách khách mời.'],['x:Yêu cầu chỉnh sửa','Còn sửa được thì nên Yêu cầu chỉnh sửa. Bấm Từ chối là đề xuất kết thúc; phần này làm thử ở bước E3.']]],
'B1':[[loc('transactions-filter-direction','Chọn loại bút toán.','Phiếu chi'),loc('transactions-filter-source','Chọn nguồn quỹ.','Trụ sở chính'),loc('transactions-filter-status','Chọn trạng thái.','Chờ giao dịch'),TIM,['w:Phiếu chi|Chờ giao dịch','Các phiếu chi còn phải thực hiện từ quỹ Trụ sở chính.'],BOLOC]],
'B2':[[['i:Số phiếu, mã đề xuất, người nộp/nhận','Tìm theo mã đề xuất cũng ra phiếu.','DX2600155'],TIM,['r:>Xem chi tiết','Bấm hình con mắt.'],['x:Đề xuất liên kết','Thấy phiếu này tạo từ đề xuất nào.'],['t:Lịch sử xác nhận','Mở tab Lịch sử xác nhận.'],['x:Phạm Thị Lan','Ai xác nhận, lúc nào, kèm chứng từ.']]],
'B3':[[['i:Số phiếu, mã đề xuất, người nộp/nhận','Tìm phiếu cần chi.','Nhật Bản'],TIM,['r:Nhật Bản>Xác nhận thực hiện thu / chi','Bấm Xác nhận thực hiện thu / chi.'],['g:input[aria-label="Chọn khoản 2"]','Khoản 2 chưa chi được thì bỏ tích.'],['x:Xác nhận lần này','Số tiền xác nhận chỉ còn khoản 1.'],['f:Lý do lệch so với ngày mong muốn','Chi khác ngày mong muốn thì phải ghi lý do.','Khách dời lịch sang tháng 12.'],['u:','Đính file xác minh.','phieu-chi-ky-nhan.png'],['b:Xác nhận thực hiện','Bấm Xác nhận thực hiện.'],['k:','Xác nhận đã giao dịch.'],['w:Nhật Bản|Chờ giao dịch','Nút vẫn sáng để bạn xác nhận khoản còn lại sau.']]],
'B4':[[['r:>In phiếu','Bấm hình máy in. Trình duyệt mở hộp in với phiếu theo mẫu của công ty.'],['x:Danh sách bút toán','In xong ký tay, rồi chụp phiếu đã ký để đính khi xác nhận.']]],
'Q1':[[['g:[role=tab][data-node-key],.cash-adjustment-tabs .ant-tabs-tab:nth-child(4) [role=tab]','Bấm tab Đã kết thúc.'],['x:Danh sách điều chỉnh quỹ','Mỗi tab có số lượng bên cạnh.'],['i:Mã, tên nguồn, lý do','Tìm trong tab đang mở.','Vietcombank'],TIM,['w:Vietcombank|','Các điều chỉnh có Vietcombank là nguồn đi hoặc nguồn đến.'],['r:Vietcombank>Xem chi tiết','Bấm hình con mắt để xem lịch sử duyệt và số dư hai nguồn.']]],
'Q3':[[['b:Tạo điều chỉnh quỹ','Bấm Tạo điều chỉnh quỹ.'],['f:Nguồn chuyển (Nguồn đi)','Chọn nguồn chuyển đi.','Vietcombank'],['f:Nguồn nhận (Nguồn đến)','Chọn nguồn nhận.','Trụ sở chính'],['f:Số tiền điều chuyển','Nhập số tiền.','40000000'],['f:Thời gian mong muốn','Chọn ngày cần chuyển.','today'],['f:Lý do điều chuyển','Nhập lý do.','Rút tiền mặt chi thưởng cuối năm'],['b:Lưu nháp','Bấm Lưu nháp.'],['i:Mã, tên nguồn, lý do','Bản nháp chưa có ngày gửi nên nằm cuối danh sách. Tìm theo lý do cho nhanh.','thưởng cuối năm'],TIM,['w:40,000,000|Nháp','Điều chỉnh ở trạng thái Nháp.']],
 [['i:Mã, tên nguồn, lý do','Tìm bản nháp theo lý do.','thưởng cuối năm'],TIM,['r:40,000,000>Gửi phê duyệt','Bấm hình máy bay giấy.'],['k:','Xác nhận gửi.'],CEO,['b:Tạo & Gửi phê duyệt','Chọn đủ người duyệt thì gửi.'],['k:','Xác nhận gửi.'],['w:40,000,000|Chờ duyệt','Điều chỉnh đã gửi tới Kế toán trưởng.']]],
'Q4':[[['r:40,000,000>Thu hồi','Bấm mũi tên Thu hồi.'],['k:','Xác nhận thu hồi.'],['w:40,000,000|Nháp','Điều chỉnh về Nháp, sửa rồi gửi lại được.']]],
'R1':[[['c:Quý','Bấm Quý để xem cả quý.'],['b:Kỳ trước','Bấm mũi tên trái để lùi một kỳ.'],['b:Kỳ hiện tại','Bấm Kỳ hiện tại để về kỳ này.'],['c:Năm','Bấm Năm để xem cả năm.'],['a:Đơn vị tiền','Đổi loại tiền.','!USD'],['x:Số dư theo nguồn tiền','Chỉ còn các nguồn dùng USD. Báo cáo không quy đổi giữa hai loại tiền.']]],
'R2':[[['b:Xếp hạng khoản mục','Bấm Xếp hạng khoản mục.'],['c:Khoản thu','Bấm Khoản thu.'],['b:Ma trận chi tiết 12 tháng','Bấm Ma trận chi tiết 12 tháng.'],['c:Khoản thu','Ma trận cũng đổi được sang khoản thu.'],['a:Năm','Chọn năm cần xem.','!2025'],['x:Ma trận chi tiết 12 tháng','Tháng nào không phát sinh thì bằng 0.']]],
'R3':[[['b:Sổ chi tiết khoản Thu - Chi','Bấm Sổ chi tiết khoản Thu - Chi.'],['i:Tìm kiếm khoản mục','Gõ tên khoản mục.','thiết bị'],['g:li button[aria-pressed]','Bấm khoản mục cần xem.'],['x:Cộng phát sinh khoản mục','Từng giao dịch, kèm chứng từ và người duyệt.'],['b:Xuất Excel','Bấm Xuất Excel để tải sổ về.']]],
'R4':[[['b:Sổ quỹ tiền mặt','Bấm Sổ quỹ tiền mặt.'],['e:.ant-select:has(.ant-select-selection-item[title*=" - "])','Chọn sổ quỹ cần in.','!Trụ sở chính'],['b:In sổ quỹ','Bấm In sổ quỹ. Trình duyệt mở hộp in.'],['b:Xuất Excel','Hoặc bấm Xuất Excel để tải về.']]],
'K1':[[['i:Tìm theo mã, tên khoản mục...','Nhập mã hoặc tên.','phí'],loc('categories-filter-type','Chọn loại khoản mục.','Khoản chi'),TIM,['r:Công tác phí>Xem chi tiết','Bấm hình con mắt.'],['x:Mô tả / Hướng dẫn áp dụng','Phần mô tả giúp người lập chọn đúng khoản.']]],
'K2':[[['b:Thêm khoản mục','Bấm Thêm khoản mục.'],['f:Danh mục thu chi','Chọn danh mục chứa khoản này.','Chi phí vận hành'],['x:Mã khoản mục','Hệ thống gợi ý mã kế tiếp, sửa được khi tạo.'],['f:Tên khoản mục','Nhập tên.','Phí giao nhận chứng từ'],['f:Mô tả / Hướng dẫn áp dụng','Ghi khi nào dùng khoản này.','Chuyển phát thư, hợp đồng, hóa đơn'],['b:Thêm khoản mục','Bấm Thêm khoản mục để lưu.'],['w:Phí giao nhận|Đang sử dụng','Khoản mới chọn được ngay trong đề xuất.']]],
'K3':[[['r:Phí giao nhận>Chỉnh sửa','Bấm bút chì.'],['x:Mã khoản mục','Mã và loại đã khóa sau khi tạo.'],['f:Mô tả / Hướng dẫn áp dụng','Sửa mô tả.','!Chuyển phát trong nước và quốc tế'],LUU,['w:Phí giao nhận|quốc tế','Mô tả đã đổi.']]],
'K4':[[['r:Phí giao nhận>Ngừng sử dụng','Bấm hình cấm.'],['k:','Xác nhận ngừng.'],['w:Phí giao nhận|Ngừng sử dụng','Người lập đề xuất không còn thấy khoản này.'],['r:Phí giao nhận>Kích hoạt lại','Bấm mũi tên để dùng lại.'],['k:','Xác nhận.'],['w:Phí giao nhận|Đang sử dụng','Khoản mục dùng lại bình thường.']]],
'N1':[[['b:Thêm danh mục','Bấm Thêm danh mục.'],['f:Loại danh mục','Chọn Khoản chi hoặc Khoản thu.'],['f:Mã danh mục','Nhập mã: chữ hoa, số, gạch ngang.','CP-GN'],['f:Tên danh mục','Nhập tên.','Chi phí giao nhận'],['b:Thêm danh mục','Bấm Thêm danh mục để lưu.'],['w:CP-GN|Đang sử dụng','Danh mục mới đã có. Tiếp theo thêm khoản mục vào đó.']]],
'N2':[[['r:CP-GN>Chỉnh sửa','Bấm bút chì.'],['f:Tên danh mục','Sửa tên.','!Chi phí giao nhận, chuyển phát'],LUU,['r:CP-GN>Ngừng sử dụng','Không dùng nữa thì bấm hình cấm.'],['k:','Xác nhận. Mọi khoản mục trong danh mục cũng thôi được chọn.'],['r:CP-GN>Kích hoạt lại','Bấm mũi tên để dùng lại.'],['k:','Xác nhận.'],['w:CP-GN|Đang sử dụng','Danh mục dùng lại bình thường.']]],
'V1':[[loc('fund-sources-filter-kind','Chọn loại nguồn.','Tiền mặt'),loc('fund-sources-filter-status','Chọn trạng thái.','Đang hoạt động'),TIM,['r:Trụ sở chính>Xem chi tiết','Bấm hình con mắt.'],['x:Số dư hiện tại','Số dư tự đổi theo phiếu thu, chi và điều chỉnh quỹ, không sửa tay.']]],
'V2':[[['b:Thêm nguồn tiền','Bấm Thêm nguồn tiền.'],['f:Mã nguồn tiền','Nhập mã.','QTM-DN'],['f:Tên nguồn tiền quỹ','Nhập tên.','Quỹ tiền mặt - Văn phòng Đà Nẵng'],['f:Đơn vị / Công ty sở hữu','Chọn đơn vị.','Ouransoft Group'],['f:Tồn ban đầu','Nhập số tiền đang có. Chỉ nhập được lúc tạo.','!20000000'],['b:Thêm nguồn tiền','Bấm Thêm nguồn tiền để lưu.'],['w:QTM-DN|','Quỹ mới có số dư bằng tồn ban đầu.']]],
'V3':[[['r:QTM-DN>Chỉnh sửa','Bấm bút chì.'],['f:Định mức','Nhập định mức. Chỉ để theo dõi, không chặn chi.','!100000000'],['f:Trạng thái hoạt động','Tạm khóa hoặc ngưng sử dụng quỹ ở đây.'],LUU,['w:QTM-DN|100,000,000','Định mức mới đã lưu.']]],
'T1':[[['i:Mã hoặc tên loại tiền','Nhập mã loại tiền.','USD'],TIM,['r:USD>Xem chi tiết','Bấm hình con mắt.'],['x:Tỷ giá tham chiếu','Tỷ giá đang dùng cho giao dịch và báo cáo.']]],
'T2':[[['b:Thêm loại tiền tệ','Bấm Thêm loại tiền tệ.'],['f:Mã tiền tệ','Nhập mã ba chữ.','JPY'],['f:Tên loại tiền','Nhập tên.','Yên Nhật'],['f:Ký hiệu','Nhập ký hiệu.','¥'],['f:Tỷ giá tham chiếu (VND)','Nhập tỷ giá.','!170'],['b:Thêm loại tiền tệ','Bấm Thêm loại tiền tệ để lưu.'],['w:JPY|','Loại tiền mới chọn được khi tạo nguồn tiền.']]],
'T3':[[['r:USD>Chỉnh sửa','Bấm bút chì ở dòng USD.'],['f:Tỷ giá tham chiếu (VND)','Sửa tỷ giá.','!26100'],LUU,['w:USD|26,100','Giao dịch từ nay lưu theo tỷ giá mới; giao dịch cũ giữ nguyên.']]],
'U1':[[['g:[data-testid=approval-route-create]','Bấm Tạo tuyến.'],['f:Tên tuyến','Nhập tên tuyến.','Tuyến Kho vận'],['x:Mã tuyến','Mã tự sinh theo tên, sửa được khi tạo.'],['b:Tạo tuyến','Bấm Tạo tuyến.'],['x:Các cấp duyệt','Tuyến mới có sẵn các cấp như tuyến mặc định để bạn chỉnh.']]],
'U2':[[TUYEN,['g:[data-testid=approval-step-add]','Bấm Thêm cấp duyệt.'],['e:ol li:last-child input[data-testid=approval-step-name]','Đặt tên cấp.','!Giám đốc'],['g:ol li:last-child [data-testid=approval-step-approver-kind] .ant-segmented-item:last-child','Chọn duyệt theo Vai trò. Chọn Người nếu chỉ đích danh một người.'],['e:ol li:last-child [data-testid=approval-step-role]','Chọn vai trò duyệt.','Ban giám đốc'],['x:Có thay đổi chưa lưu','Kéo dấu sáu chấm đầu dòng để đổi thứ tự, bấm thùng rác để xóa cấp. Bấm Hủy để bỏ mọi thay đổi.'],LUUT,['x:Đã lưu tuyến phê duyệt','Đề xuất đang chờ duyệt vẫn đi theo tuyến cũ.']]],
'U3':[[TUYEN,['e:[data-testid=approval-route-departments] input:not([type=checkbox])','Tìm đơn vị.','Customer'],['g:[data-testid=approval-route-departments] .ant-checkbox-input','Tích đơn vị cần dùng tuyến này.'],LUUT,['x:Đã lưu tuyến phê duyệt','Đề xuất mới của đơn vị này đi theo Tuyến Kho vận.']]],
'U4':[[['g:[data-testid=print-template-placeholders-open]','Bấm Mã dùng trong mẫu.'],['x:so_phieu','Gõ các mã này vào ô Excel; khi in, hệ thống thay bằng dữ liệu của phiếu.'],['g:[data-testid=print-template-placeholders-open]','Bấm lần nữa để đóng bảng mã.'],['g:[data-testid=print-template-download-payment]','Tải mẫu Giấy đề nghị thanh toán về để sửa.'],['e:[data-testid=print-template-payment]','Tải mẫu đã sửa lên.','Giay de nghi thanh toan - Kho van.xlsx'],['x:Mẫu riêng','Tuyến này in theo mẫu riêng; tuyến khác vẫn dùng mẫu của công ty.'],['g:[data-testid=print-template-remove-payment]','Muốn quay về mẫu công ty thì bấm thùng rác.'],['g:.ant-popconfirm .ant-btn-primary','Xác nhận xóa mẫu riêng.'],['x:Đã xoá mẫu riêng','Phiếu lại in theo mẫu của công ty.']]],
'U5':[[TUYEN,['g:[data-testid=approval-route-departments] .ant-checkbox-checked .ant-checkbox-input','Tuyến đang gán cho đơn vị thì không ngừng được. Bỏ tích đơn vị trước.'],LUUT,BACHAM,['c:Ngừng sử dụng','Bấm Ngừng sử dụng.'],['k:','Xác nhận ngừng.'],BACHAM,['c:Sử dụng lại','Bấm Sử dụng lại.'],['k:','Xác nhận.'],BACHAM,['c:Đặt làm mặc định','Bấm Đặt làm mặc định.'],['x:Đã đặt tuyến mặc định','Đơn vị không gán tuyến nào sẽ đi theo tuyến này. Mỗi loại chỉ có một tuyến mặc định.']]],
'Z1':[[['g:[data-test=cash-require-attachment-payment]','Gạt công tắc Thanh toán khoản chi. Lưu ngay, không có nút Lưu.'],['x:Bắt buộc chứng từ','Từ giờ đề xuất thanh toán thiếu chứng từ sẽ không gửi được.'],['g:[data-test=cash-require-attachment-payment]','Gạt lại để tắt.']]],
'Z2':[[['a:Chọn tháng cần khóa','Chọn tháng. Chỉ có các tháng đã kết thúc và chưa khóa.','11/2026'],['b:Khóa kỳ','Bấm Khóa kỳ.'],['k:','Đọc kỹ: khóa rồi không mở lại được.'],['x:đang chờ người đề nghị xác nhận','Tháng này còn khoản chưa xác nhận xong nên hệ thống chưa cho khóa. Nhắc người đề nghị xác nhận rồi khóa lại.']]]
});
document.head.insertAdjacentHTML('beforeend',`<style>
.gd{position:absolute;overflow:hidden;pointer-events:none;z-index:2}
.gd-r{position:absolute;box-sizing:border-box;border:3px solid #f59e0b;border-radius:9px;box-shadow:0 0 0 9999px rgba(12,22,44,.3);transition:left .18s,top .18s,width .18s,height .18s}
.gd.open .gd-r{box-shadow:none}.gd.open .gd-c{visibility:hidden}
.gd-c{position:absolute;width:310px;max-width:calc(100% - 20px);box-sizing:border-box;background:#fff;color:#16202e;border-radius:12px;padding:12px 14px;box-shadow:0 10px 30px rgba(10,20,40,.35);pointer-events:auto;font-size:15px;line-height:1.45}
.gd-c b{display:block;font-size:13px;color:#9a5a00;margin-bottom:2px}.gd-c p{margin:0 0 10px}.gd-c p strong{font-weight:600}
.gd-c div{display:flex;gap:8px;flex-wrap:wrap}.gd-c button{font:inherit;font-size:14px;font-weight:600;padding:6px 12px;border-radius:8px;border:1px solid #b9c3d3;background:#fff;color:#16202e;cursor:pointer}
.gd-c button.p{background:#1d5fd8;border-color:#1d5fd8;color:#fff}.gd-c button:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.gd-r{transition:none}}
</style>`);
const CLICK='bkrtgc',LOOK='xw',norm=s=>s.replace(/\s+/g,' ').trim();
const so=x=>x.replace(/[,\s]/g,'').toLowerCase(),dep=x=>/^\d{4,}$/.test(x)&&+x>9999?(+x).toLocaleString('en-US'):x;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let run=null;
function stop(){if(run){clearInterval(run.timer);run.layer.remove();run=null}}
function start(id,scene,frame,host,onNext,nhan='Sang bước tiếp ›'){
 stop();const steps=G[id]&&G[id][scene];if(!steps)return;
 const layer=document.createElement('div');layer.className='gd';layer.innerHTML='<div class="gd-r"></div><div class="gd-c" role="status"></div>';host.appendChild(layer);
 const ring=layer.firstChild,card=layer.lastChild,r=run={layer,timer:0};
 let i=0,entered=-1,before='',lost=0,doc=null,busy=false,shown='',at0=0,born=0,files=0,ready=false,last='',same0=0,bam=0,cuon=0,lan=0,hop=false,dong=0;const sot=new Set();
 const W=()=>frame.contentWindow;
 const vis=e=>{if(!e)return false;const b=e.getBoundingClientRect();if(b.width<2||b.height<2)return false;const c=W().getComputedStyle(e);return c.visibility!='hidden'&&c.display!='none'};
 const all=(s,q)=>[...s.querySelectorAll(q)].filter(vis);
 const open=q=>all(doc,q).filter(d=>!d.closest('[data-state=closed]'));
 const scope=()=>open('[role=alertdialog],[role=dialog]').pop()||doc.body;
 const bare=x=>norm(x.textContent).replace(/\s*\*/g,'').trim();
 const name=b=>norm(b.getAttribute('aria-label')||b.textContent);
 const btn=(s,t)=>all(s,'button,a[role=button]').filter(b=>!b.disabled&&(name(b)==t||norm(b.textContent)==t)).pop();
 // bảng có cột ghim: một dòng nằm ở hai bảng, cùng rowid
 const rows=(s,t)=>all(s,'tr.vxe-body--row,.ant-table-tbody tr').filter(x=>x.textContent.includes(t));
 const same=x=>x.getAttribute('rowid')?all(doc,'tr[rowid="'+x.getAttribute('rowid')+'"]'):[x];
 const FIELD='.ant-select,.ant-picker,.ant-input-number,.ant-upload-wrapper,input,textarea';
 const wrap=x=>x.closest('.ant-select,.ant-picker,.ant-input-number')||x;
 function find(d){const k=d[0],a=d.slice(2),s=scope();
  if(k=='b')return s.getAttribute&&s.getAttribute('role')=='alertdialog'?null:btn(s,a);
  if(k=='k'){const m=open('[role=alertdialog]').pop();return m&&all(m,'button').pop()}
  if(k=='r'){const [n,t]=a.split('>');for(const x of rows(s,n))for(const y of same(x)){const b=btn(y,t);if(b)return b}return null}
  if(k=='w'){const [n,t]=a.split('|');return rows(s,n).find(x=>!t||x.textContent.includes(t))}
  if(k=='t')return all(s,'[role=tab]').find(x=>norm(x.textContent).replace(/\s*\(\d+\)$/,'')==a);
  if(k=='f'){if(s===doc.body)return null;let l=all(s,'label,span.text-sm.font-medium').find(x=>bare(x)==a);while(l&&l!=s&&!l.querySelector(FIELD))l=l.parentElement;return l==s?null:l}
  if(k=='a'){const x=[...s.querySelectorAll('[aria-label="'+a+'"]')].map(wrap).find(vis);return x}
  if(k=='i'){const x=all(s,'input,textarea').find(x=>x.placeholder==a);return x}
  if(k=='u'){const f=[...s.querySelectorAll('input[type=file]')].filter(x=>vis(x.closest('.ant-upload-wrapper')||x.parentElement)).pop();return f&&(f.closest('td,.ant-form-item,.gap-1\\.5')||f.closest('.ant-upload-wrapper'))}
  if(k=='m')return all(s,'input[autocomplete="one-time-code"]')[0];
  if(k=='e'||k=='g')return all(s,a)[0];
  if(k=='c')return all(s,'*').filter(x=>norm(x.textContent)==a&&![...x.children].some(y=>vis(y)&&norm(y.textContent)==a))[0];
  const t=a.toLowerCase();let hit=null;const vung=[s,...all(doc,'.ant-notification-notice,.ant-message-notice')];for(const x of vung.flatMap(z=>all(z,'*')))if(norm(x.textContent).toLowerCase().includes(t)&&![...x.children].some(c=>vis(c)&&norm(c.textContent).toLowerCase().includes(t))){hit=x;break}
  return hit}
 // khuất: ra ngoài khung cuộn, hoặc bị phần khác (chân hộp thoại, cột ghim) che
 const khuat=el=>{const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+Math.min(b.height/2,200);if(x<0||y<0||x>W().innerWidth||y>W().innerHeight)return true;for(let p=el.parentElement;p&&p!==doc.body;p=p.parentElement){const c=W().getComputedStyle(p),q=p.getBoundingClientRect();if(c.overflowX!='visible'&&b.width<=q.width&&(b.left<q.left-2||b.right>q.right+2)||c.overflowY!='visible'&&b.height<=q.height&&(b.top<q.top-2||b.bottom>q.bottom+2))return true}const h=doc.elementFromPoint(x,y);return!!h&&!el.contains(h)&&!h.contains(el)&&!h.closest('.ant-notification,.ant-message,.ant-tooltip')};
 const kind=d=>CLICK.includes(d[0])?'click':LOOK.includes(d[0])?'look':'fill';
 const val=el=>{if(!el)return'';const num=el.querySelectorAll('.ant-input-number input');const n=num.length?[...num]:el.matches('input,textarea')?[el]:[...el.querySelectorAll('input:not([type=file]):not([type=search]),textarea')];const v=n.map(x=>x.value);
  if(v.length>1&&v.some(x=>!x))return'';return v.join('|')+[...el.querySelectorAll('.ant-select-selection-item')].map(x=>x.textContent).join('|')+(el.querySelector('input[type=file]')?[...el.querySelectorAll('.ant-upload-list-item-done,.ant-tag')].map(x=>'tệp').join('|')+(/Mẫu riêng/.test(el.textContent)?'tệp':''):'')};
 const dropOpen=()=>all(doc,'.ant-select-dropdown,.ant-picker-dropdown').some(x=>!/-hidden/.test(x.className));
 const setText=(x,v)=>{const p=x.tagName=='TEXTAREA'?W().HTMLTextAreaElement:W().HTMLInputElement;x.focus();Object.getOwnPropertyDescriptor(p.prototype,'value').set.call(x,v);x.dispatchEvent(new (W().Event)('input',{bubbles:true}));x.dispatchEvent(new (W().Event)('change',{bubbles:true}))};
 const mouse=(x,t)=>x.dispatchEvent(new (W().MouseEvent)(t,{bubbles:true,cancelable:true,view:W()}));
 // ảnh chứng từ mẫu, vẽ ngay trong trình duyệt
 async function photo(s){if(/xlsx$/.test(s))return new (W().File)(['demo'],s,{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});const c=document.createElement('canvas');c.width=640;c.height=420;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,640,420);x.strokeStyle='#9aa5b5';x.strokeRect(20,20,600,380);x.fillStyle='#16202e';x.font='28px sans-serif';x.fillText('Chứng từ mẫu',50,80);x.font='20px sans-serif';for(let j=0;j<5;j++)x.fillRect(50,130+j*45,420-j*40,3);const b=await new Promise(r=>c.toBlob(r,'image/png'));return new (W().File)([b],s,{type:'image/png'})}
 async function fill(el,s){
  const over=s[0]=='!';if(over)s=s.slice(1);if(!over&&val(el))return;
  if(s=='today'){const d=new Date();s=[d.getDate(),d.getMonth()+1].map(x=>String(x).padStart(2,'0')).join('/')+'/'+d.getFullYear()}
  const file=el.querySelector('input[type=file]'),sel=el.matches('.ant-select')?el:el.querySelector('.ant-select'),pick=el.matches('.ant-picker')?el:el.querySelector('.ant-picker');
  if(file){const t=new (W().DataTransfer)();t.items.add(await photo(s));file.files=t.files;file.dispatchEvent(new (W().Event)('change',{bubbles:true}))}
  else if(sel){mouse(sel.querySelector('.ant-select-selector'),'mousedown');await wait(350);const o=all(doc,'.ant-select-item-option').filter(x=>!x.closest('.ant-select-dropdown-hidden'));const h=o.find(x=>x.textContent.includes(s))||o[0];if(h)h.click();await wait(150);const q=sel.querySelector('input');if(q)q.blur();mouse(doc.body,'mousedown');mouse(doc.body,'mouseup')}
  else if(pick){const x=pick.querySelector('input');mouse(x,'mousedown');x.focus();x.click();await wait(200);setText(x,s);await wait(100);x.dispatchEvent(new (W().KeyboardEvent)('keydown',{key:'Enter',code:'Enter',keyCode:13,which:13,bubbles:true}));await wait(100);x.blur()}
  else for(const x of el.matches('input,textarea')?[el]:el.querySelectorAll('.ant-input-number').length?el.querySelectorAll('.ant-input-number input'):el.querySelectorAll('input,textarea')){setText(x,s);x.blur()}
  await wait(250)}
 // vùng bấm rộng hơn chữ: bấm vào mép nút vẫn tính
 const near=el=>el.closest('button,a,label,[role=menuitem],[role=tab],.ant-dropdown-menu-item,.vxe-cell--sort')||el;
 const cham=(j,x)=>{const el=find(steps[j][0]);return el&&(el.contains(x)||kind(steps[j][0])=='click'&&near(el).contains(x))};
 function hook(d){doc=d;
  d.addEventListener('click',e=>{if(run!==r||busy||Date.now()-bam<120)return; // bấm vào nhãn sinh thêm một cú bấm vào ô chọn: chỉ tính một
   for(let j=i;j<steps.length;j++)if(kind(steps[j][0])=='click'){if(cham(j,e.target)){bam=Date.now();go(j+1);return}if(find(steps[j][0]))return}},true);
  // người dùng chuyển sang ô của việc sau: đi theo họ
  const theo=x=>{if(run!==r||busy)return;for(let j=i;j<steps.length&&kind(steps[j][0])!='click';j++)if(kind(steps[j][0])=='fill'&&cham(j,x)){if(j>i){for(let m=i;m<j;m++)if(kind(steps[m][0])=='fill'&&steps[m][2]&&!val(find(steps[m][0])))sot.add(m);go(j)}return}};
  d.addEventListener('mousedown',e=>theo(e.target),true);
  d.addEventListener('keyup',e=>{if(e.key=='Tab')theo(e.target)},true);
  // gõ Enter trong ô lọc thay cho nút Tìm kiếm
  d.addEventListener('keydown',e=>{if(run!==r||busy||e.key!='Enter'||e.isComposing||!e.target.matches('input')||scope()!==doc.body)return;for(let j=i;j<=i+1&&j<steps.length;j++)if(steps[j][0]=='b:Tìm kiếm'&&(j==i||cham(i,e.target))){go(j+1);return}},true)}
 function go(n){
  // sắp tới nút bấm mà còn ô bị bỏ lại phía trước: nhắc điền, mỗi ô một lần
  if(sot.size&&n>i&&steps[n]&&kind(steps[n][0])=='click'&&kind(steps[i][0])!='click'){for(const m of [...sot].sort((a,b)=>a-b)){sot.delete(m);const el=find(steps[m][0]);if(el&&!val(el)){n=m;break}}}
  i=n;entered=-1;lost=0;last='';same0=0;cuon=0;lan=0;if(i>=steps.length)done()}
 function done(){i=steps.length;place(null);paint('Xong','Bạn đã làm hết các việc của phần này.',[['Làm lại',()=>onNext('again')],[nhan,()=>onNext('next'),1]])}
 function paint(h,t,bs){const key=h+t+bs.map(b=>b[0]);if(key==shown)return;shown=key;card.innerHTML=`<b>${h}</b><p>${t}</p><div></div>`;const w=card.lastChild;for(const [l,f,p] of bs){const b=document.createElement('button');b.type='button';b.textContent=l;if(p)b.className='p';b.onclick=f;w.appendChild(b)}}
 function place(el){
  const fr=frame.getBoundingClientRect(),ho=host.getBoundingClientRect();Object.assign(layer.style,{left:fr.left-ho.left+'px',top:fr.top-ho.top+'px',width:fr.width+'px',height:fr.height+'px'});
  const cw=card.offsetWidth,ch=card.offsetHeight,VW=fr.width,VH=fr.height;
  if(!el){ring.style.display='none';card.style.left=Math.max(10,VW-cw-16)+'px';card.style.top=VH-ch-16+'px';return}
  const b=el.getBoundingClientRect(),L=Math.max(3,b.left-5),T=Math.max(3,b.top-5),R=Math.min(VW-3,b.right+5),B=Math.min(VH-3,b.bottom+5);
  ring.style.display='';Object.assign(ring.style,{left:L+'px',top:T+'px',width:Math.max(0,R-L)+'px',height:Math.max(0,B-T)+'px'});
  const cx=Math.min(Math.max(10,(L+R)/2-cw/2),VW-cw-10),cy=Math.min(Math.max(10,T),VH-ch-10);
  const o=[[R+12,cy,VW-R-12>=cw+10],[L-cw-12,cy,L-12>=cw+10],[cx,B+12,VH-B-12>=ch+10],[cx,T-ch-12,T-12>=ch+10]];
  // trường nhập: ưu tiên đứng cạnh để không che các trường khác; nút, dòng: ưu tiên trên hoặc dưới
  const p=(kind(steps[i][0])=='fill'?o:[o[2],o[3],o[0],o[1]]).find(x=>x[2])||[cx,(T+B)/2>VH/2?10:VH-ch-10];
  card.style.left=p[0]+'px';card.style.top=Math.max(10,Math.min(p[1],VH-ch-10))+'px'}
 async function help(){if(busy)return;const [d,,s]=steps[i],el=find(d);if(!el)return;busy=true;const at=i;
  try{if(kind(d)=='click'){if(/route-menu/.test(d))await wait(1000);mouse(el,'mousedown');mouse(el,'mouseup');el.click();go(at+1)}else{for(let q=0;q<8;q++){const now=find(d);if(now)await fill(now,s);if(d[0]=='m'){await wait(600);break}for(let z=0;z<8&&d[0]=='u'&&!val(find(d));z++)await wait(250);if(val(find(d)))break;await wait(250)}if(run===r&&i==at&&(d[0]=='m'||val(find(d))))go(at+1)}}finally{busy=false}}
 function tick(){if(run!==r)return;let d;try{d=frame.contentDocument}catch(e){return stop()}
  if(!d||!d.body||d.readyState=='loading'||!d.querySelector('#app')?.children.length||!d.querySelector('main,.vxe-table,[role=tab]'))return;if(d!==doc){born=Date.now();files=0;ready=false;lost=0;hook(d);i=0;entered=-1;shown=''}
  // web tải nốt các hộp thoại sau khi bảng hiện; bấm sớm hơn thì hộp chưa sẵn sàng
  const loaded=W().performance.getEntriesByType('resource').length;if(loaded!=files){files=loaded;born=Date.now();if(lost)lost=born}
  if(!ready){if(Date.now()-born<1400)return;ready=true}
  layer.classList.toggle('open',!busy&&dropOpen());
  if(i>=steps.length)return done();
  const [t,text,sample]=steps[i],el=find(t),k=kind(t);
  if(!el){if(busy)return;if(k=='fill'&&t[0]=='m'&&entered==i){go(i+1);return}
   if(!lost)lost=Date.now();
   // màn hẹp: bộ lọc nằm sau nút Bộ lọc
   if(/-filter-|^i:|^b:(Tìm kiếm|Đặt lại)$/.test(t)&&Date.now()-lost>600){const o=all(scope(),'button').find(x=>/^Bộ lọc/.test(name(x)));if(o){paint('Mở bộ lọc','Trên màn hẹp, bấm Bộ lọc để thấy các ô tìm kiếm.',[['Làm giúp tôi',()=>o.click()]]);place(o,1);return}}
   const cho=Date.now()-lost,truoc=()=>{for(let j=i-1;j>=0;j--)if(kind(steps[j][0])!='look'&&find(steps[j][0]))return j;return -1};
   // việc chỉ để xem: chỗ cần xem tự mất (thông báo tắt) thì vẫn giữ lời, không lùi
   if(k=='look'&&(entered==i||cho>4000)){place(null);paint(`Việc ${i+1}/${steps.length}`,text,[[i==steps.length-1?'Xong':'Tiếp ›',()=>go(i+1),1]]);return}
   if(entered==i){ // đang thấy rồi mất: đã sang màn sau, hoặc đã đóng hộp thoại
    if(cho>400&&i+1<steps.length&&find(steps[i+1][0])){go(i+1);return}
    if(cho>2500){const j=truoc();if(j>=0){go(j);return}}}
   if(cho>6000){place(null);const j=truoc();paint('Chưa thấy chỗ cần làm','Việc này: '+text+' Màn hình đang mở không có chỗ đó.',[...(j>=0?[['Quay lại việc '+(j+1),()=>go(j)]]:[]),['Bỏ qua việc này',()=>go(i+1)],['Làm lại từ đầu',()=>onNext('again')]])}
   else if(cho>1200){place(null);paint('Đang mở…','Chờ màn hình tải xong.',[])}
   else ring.style.display='none';return}
  lost=0;
  // biểu mẫu đã bị đóng giữa chừng (ngoài trang có thể có nút trùng tên): về việc mở lại biểu mẫu
  if(entered==i&&hop&&k!='look'&&scope()===doc.body){if(!dong)dong=Date.now();if(Date.now()-dong>1500){for(let j=0;j<i;j++)if(kind(steps[j][0])=='click'&&find(steps[j][0])){sot.clear();go(j);return}}}else dong=0;
  if(entered!=i){entered=i;hop=scope()!==doc.body;dong=0;at0=Date.now();before=val(el);
   // ô đã có đúng giá trị (người dùng nhập trước, hoặc biểu mẫu điền sẵn): coi như xong
   if(k=='fill'&&sample&&before&&(sample[0]!='!'||so(before).includes(so(sample.slice(1))))){go(i+1);return}}
  // hộp thoại đang mở còn xê dịch, nên trong giây đầu thấy khuất thì cuộn lại
  if(lan<4&&Date.now()-cuon>350&&!dropOpen()&&khuat(el)){cuon=Date.now();lan++;const b=el.getBoundingClientRect();el.scrollIntoView({block:b.height>W().innerHeight?'start':'center',inline:'center'})}
  if(k=='fill'&&!busy){const v=val(el),x=doc.activeElement;if(v!=last){last=v;same0=Date.now()}
   // còn con trỏ trong ô thì chờ ngừng gõ một chút
   const go1=el.contains(x)&&/INPUT|TEXTAREA/.test(x.tagName)&&!x.readOnly&&x.type!='search';
   if(v&&v!=before&&!dropOpen()&&(!go1||Date.now()-same0>1300)){go(i+1);return}}
  const bs=[];if(k=='click'||sample)bs.push(['Làm giúp tôi',help]);if(k=='look'||k=='fill'&&val(el))bs.push([i==steps.length-1?'Xong':'Tiếp ›',()=>go(i+1),1]);
  const vd=k=='fill'&&sample&&!/^(today|\d{6})$|\.(png|xlsx)$/.test(sample)?` Ví dụ: <strong>${dep(sample.replace(/^!/,''))}</strong>`:'';paint(`Việc ${i+1}/${steps.length}`,text+vd,bs);place(el)}
 r.timer=setInterval(tick,150)}
return{start,stop,has:(id,k)=>!!(G[id]&&G[id][k]),G}
})();
