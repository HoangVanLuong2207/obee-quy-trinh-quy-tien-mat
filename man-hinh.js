/* Chức năng của từng màn hình, ngoài việc chính trong sơ đồ luồng.
   Mỗi chức năng: [mã, tên, dùng khi nào, cảnh demo [luồng ghi, mốc, việc cần làm]...]. Chỉ dẫn từng thao tác nằm ở guide.js, cùng mã. */
window.MH=(function(){
const M=[
{t:'Quản lý đề xuất',w:'Hồ Thị Yến – người đề nghị',s:['1','8','10','E1','E2','E3','S3'],f:[
['P1','Tìm và lọc đề xuất','Tìm theo mã hoặc nội dung, lọc theo loại và trạng thái.',['cn-dx','P1','Nhập điều kiện ở Bộ lọc bên trái rồi bấm Tìm kiếm. Đặt lại để bỏ lọc.']],
['P2','Xem chi tiết đề xuất','Xem khoản mục, bút toán đã tạo và lịch sử phê duyệt của một đề xuất.',['cn-dx','P1','Bấm hình con mắt ở dòng cần xem.']],
['P3','Lưu nháp, gửi sau','Chưa đủ thông tin thì lưu nháp, đủ rồi gửi thẳng từ danh sách.',['cn-dx','P3','Tạo đề xuất rồi bấm Lưu nháp.'],['cn-dx','P3b','Gửi bản nháp từ danh sách. Còn thiếu người duyệt thì hệ thống mở biểu mẫu để chọn.']],
['P4','Thêm, xóa khoản mục và đính chứng từ','Một đề xuất có nhiều khoản, mỗi khoản có chứng từ riêng.',['cn-dx','P4','Mở biểu mẫu, thêm khoản mục, đính tệp, xóa khoản thừa.']],
['P5','Lập đề xuất thu tiền','Khi có tiền nộp vào quỹ: khách trả, nhà cung cấp hoàn tiền.',['cn-dx','P5','Tạo đề xuất loại Thu tiền rồi gửi phê duyệt.']],
['P6','Sắp xếp, chọn cột, đổi số dòng','Dùng được ở mọi danh sách của phân hệ.',['cn-dx','P1','Bấm tiêu đề cột để sắp xếp; các nút góc phải để làm mới, phóng to, chọn cột.']]]},
{t:'Phê duyệt đề xuất',w:'Lê Thu Hà – Kế toán trưởng',s:['2','3','4','5','E2','E3','E4','S2'],f:[
['A1','Lọc hồ sơ cần duyệt','Lọc theo phạm vi, từ khóa, bộ phận và cấp duyệt hiện tại.',['cn-pd','A1','Đổi Phạm vi để xem hồ sơ chờ duyệt, đã xử lý hoặc tất cả.']],
['A2','Xem lại hồ sơ đã xử lý','Tra lại quyết định, ý kiến và người duyệt của từng cấp.',['cn-pd','A1','Chọn Phạm vi Đã xử lý rồi mở hồ sơ.']],
['A3','Từ chối ngay từ danh sách','Mở thẳng ô ghi lý do, không phải tìm tab quyết định.',['cn-pd','A3','Bấm hình cấm ở dòng đang chờ bạn.']]]},
{t:'Bút toán Thu - Chi',w:'Phạm Thị Lan – Thủ quỹ',s:['6','7','9','E5','E6'],f:[
['B1','Tìm và lọc phiếu thu, phiếu chi','Lọc theo loại phiếu, nguồn quỹ và trạng thái thực hiện.',['cn-bt','B1','Nhập điều kiện ở Bộ lọc rồi bấm Tìm kiếm.']],
['B2','Xem chi tiết phiếu','Xem đề xuất liên kết, từng khoản và lịch sử xác nhận.',['cn-bt','B1','Bấm hình con mắt ở dòng phiếu.']],
['B3','Xác nhận từng khoản','Chỉ chi hoặc thu được một phần thì xác nhận khoản đó trước.',['cn-bt','B3','Bỏ tích khoản chưa thực hiện rồi xác nhận khoản còn lại.']],
['B4','In phiếu thu, phiếu chi','In phiếu theo mẫu của công ty để ký.',['cn-bt','B1','Bấm hình máy in ở dòng phiếu.']]]},
{t:'Điều chỉnh quỹ',w:'Vũ Hoàng Nam – Nhân sự tài chính',s:['D1','D2','D3','D4','D5','D6','E7','E8','E9'],f:[
['Q1','Tìm và xem theo trạng thái','Chuyển tab trạng thái hoặc tìm theo mã, tên nguồn, lý do.',['cn-dc','Q1','Bấm các tab ở đầu danh sách, hoặc tìm bằng từ khóa.']],
['Q3','Lưu nháp rồi gửi','Soạn trước điều chỉnh, gửi phê duyệt khi đã chắc chắn.',['cn-dc','Q3','Tạo điều chỉnh quỹ rồi bấm Lưu nháp.'],['cn-dc','Q3b','Gửi bản nháp từ danh sách.']],
['Q4','Thu hồi điều chỉnh đã gửi','Chưa ai duyệt thì rút lại được để sửa.',['cn-dc','Q4','Bấm mũi tên Thu hồi ở dòng đang Chờ duyệt.']]]},
{t:'Báo cáo & Theo dõi',w:'Lê Thu Hà – Kế toán trưởng',s:['C4'],f:[
['R1','Đổi kỳ báo cáo và loại tiền','Xem theo tháng, quý, năm; lùi về kỳ trước; đổi sang USD.',['cn-bc','R1','Dùng dãy nút kỳ báo cáo ở góc phải. Kỳ đã chọn giữ nguyên khi đổi báo cáo.']],
['R2','So khoản chi với khoản thu','Xếp hạng và ma trận 12 tháng xem được cả hai chiều.',['cn-bc','R1','Mở Xếp hạng khoản mục, đổi Khoản chi sang Khoản thu.']],
['R3','Tra sổ chi tiết một khoản, xuất Excel','Xem mọi giao dịch của một khoản mục và tải về.',['cn-bc','R1','Mở Sổ chi tiết khoản Thu - Chi, tìm khoản mục, xuất Excel.']],
['R4','In và xuất sổ quỹ','In sổ quỹ để ký, hoặc tải Excel.',['cn-bc','R1','Mở Sổ quỹ tiền mặt, chọn nguồn tiền rồi In sổ quỹ hoặc Xuất Excel.']]]},
{t:'Khoản thu / Khoản chi',w:'Lê Thu Hà – Kế toán trưởng',s:['C1'],f:[
['K1','Tìm, lọc và xem khoản mục','Lọc theo loại thu, chi và trạng thái sử dụng.',['cn-dm','K1','Nhập điều kiện ở Bộ lọc rồi bấm Tìm kiếm.']],
['K2','Thêm khoản mục','Khi có loại thu, chi mới cần theo dõi riêng.',['cn-dm','K2','Bấm Thêm khoản mục, nhập thông tin rồi lưu.']],
['K3','Sửa khoản mục','Sửa tên, mô tả, danh mục. Mã và loại không đổi được khi đã tạo.',['cn-dm','K3','Bấm bút chì ở dòng cần sửa.']],
['K4','Ngừng và dùng lại khoản mục','Khoản đã ngừng không còn chọn được cho đề xuất mới; chứng từ cũ giữ nguyên.',['cn-dm','K4','Bấm Ngừng sử dụng, rồi Kích hoạt lại.']]]},
{t:'Danh mục thu chi',w:'Lê Thu Hà – Kế toán trưởng',s:['C1'],f:[
['N1','Thêm danh mục','Danh mục gom các khoản mục cùng nhóm.',['cn-dm','N1','Bấm Thêm danh mục, nhập mã và tên rồi lưu.']],
['N2','Sửa, ngừng, dùng lại danh mục','Ngừng danh mục thì mọi khoản mục trong đó không còn chọn được.',['cn-dm','N2','Bấm bút chì để sửa; hình cấm để ngừng; mũi tên để dùng lại.']]]},
{t:'Nguồn tiền quỹ',w:'Lê Thu Hà – Kế toán trưởng',s:['C1'],f:[
['V1','Tìm và xem nguồn tiền','Xem số dư, định mức, đơn vị sở hữu của từng quỹ, tài khoản.',['cn-dm','V1','Lọc theo loại nguồn, rồi bấm hình con mắt.']],
['V2','Thêm nguồn tiền','Mở quỹ hoặc tài khoản mới, nhập tồn ban đầu một lần.',['cn-dm','V2','Bấm Thêm nguồn tiền, nhập thông tin rồi lưu.']],
['V3','Sửa định mức, trạng thái nguồn tiền','Tồn ban đầu không sửa được sau khi tạo.',['cn-dm','V3','Bấm bút chì ở dòng nguồn tiền.']]]},
{t:'Loại tiền tệ',w:'Lê Thu Hà – Kế toán trưởng',s:['C1'],f:[
['T1','Tìm và xem loại tiền','Xem ký hiệu, số thập phân, tỷ giá tham chiếu.',['cn-dm','T1','Bấm hình con mắt ở dòng loại tiền.']],
['T2','Thêm loại tiền','Khi công ty có giao dịch bằng ngoại tệ mới.',['cn-dm','T2','Bấm Thêm loại tiền tệ, nhập thông tin rồi lưu.']],
['T3','Cập nhật tỷ giá tham chiếu','Tỷ giá chỉ lưu vào giao dịch và báo cáo, không quy đổi số tiền đề xuất.',['cn-dm','T3','Bấm bút chì ở dòng USD, sửa tỷ giá.']]]},
{t:'Tuyến phê duyệt',w:'Nguyễn Văn An – CEO, chủ công ty',s:['C2'],f:[
['U1','Tạo tuyến mới','Khi một số đơn vị cần các cấp duyệt khác tuyến mặc định.',['cn-tl','U1','Bấm Tạo tuyến, nhập tên rồi lưu.']],
['U2','Thêm, sửa cấp duyệt','Thêm cấp, đổi người duyệt hoặc vai trò, đổi thứ tự, xóa cấp.',['cn-tl','U2','Chọn tuyến Kho vận, thêm một cấp duyệt rồi lưu.']],
['U3','Gán đơn vị vào tuyến','Đơn vị được tích dùng tuyến này; đơn vị khác dùng tuyến mặc định.',['cn-tl','U3','Tìm đơn vị ở khung Áp dụng cho, tích chọn rồi lưu.']],
['U4','Dùng mẫu in riêng','Tuyến cần mẫu phiếu khác thì tải mẫu Excel về sửa rồi tải lên.',['cn-tl','U4','Xem mã dùng trong mẫu, tải mẫu về, tải mẫu lên, xóa mẫu riêng.']],
['U5','Ngừng, dùng lại, đặt mặc định','Không ngừng được tuyến mặc định và tuyến còn gán cho đơn vị.',['cn-tl','U5','Bỏ gán đơn vị, rồi mở nút ba chấm ở góc phải của tuyến.']]]},
{t:'Cài đặt quỹ',w:'Lê Thu Hà – Kế toán trưởng',s:['C3'],f:[
['Z1','Bắt buộc chứng từ','Bật cho loại nào thì loại đó phải đính chứng từ khi gửi.',['cn-cd','Z1','Gạt công tắc của loại đề xuất. Hệ thống lưu ngay.']],
['Z2','Khóa kỳ','Chốt sổ tháng đã kết thúc. Khóa rồi không mở lại được.',['cn-cd','Z2','Chọn tháng rồi bấm Khóa kỳ.']]]}
];
const F={},S={};
M.forEach((m,i)=>m.f.forEach(f=>{F[f[0]]={id:f[0],ten:f[1],khi:f[2],man:m.t,i};S[f[0]]=f.slice(3).map(c=>[c[0],c[1],m.w,c[2]])}));
const ids=Object.keys(F);
const nut=f=>`<button type="button" class="mf" data-mf="${f[0]}"><b>${f[1]}</b><span>${f[2]}</span></button>`;
document.head.insertAdjacentHTML('beforeend',`<style>
#mh{margin:0 max(3vw,16px) 24px;display:none}#mh.on{display:block}
#mh>p{margin:0 0 16px;font-size:15px;color:var(--mute);max-width:72ch}
#mh section{border-top:1px solid var(--line);padding:14px 0 18px;display:grid;grid-template-columns:minmax(190px,250px) 1fr;gap:10px 28px}
#mh h2{font-size:18px;line-height:1.25;margin:0 0 4px}#mh small{display:block;color:var(--mute);font-size:13px;line-height:1.45}
.mfs{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}
.mf{display:flex;flex-direction:column;justify-content:flex-start;text-align:left;padding:10px 13px;border:1px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);font:inherit;cursor:pointer}
.mf:hover{border-color:var(--blue)}.mf b{display:block;font-size:14.5px;font-weight:600;line-height:1.35;color:var(--blue)}.mf span{display:block;font-size:13px;color:var(--mute);line-height:1.4;margin-top:2px}
#mh .vc{margin-top:6px}#mh .vc button{font:inherit;font-weight:600;color:var(--blue);background:none;border:0;padding:3px 4px;min-width:24px;cursor:pointer;text-decoration:underline;text-underline-offset:2px}
.pb .mfs{grid-template-columns:1fr;margin-top:6px}
@media(max-width:700px){#mh section{grid-template-columns:1fr}}
</style>`);
const cua=b=>M.filter(m=>m.s.includes(b));
return{M,F,S,ids,
 // nút trong bảng chi tiết của một bước
 of:b=>cua(b).map(m=>`<h3>Chức năng khác trên màn ${m.t}</h3><div class="mfs">${m.f.map(nut).join('')}</div>`).join(''),
 // chức năng cùng màn, cho thực đơn trên thanh demo
 cung:id=>(F[id]?[M[F[id].i]]:cua(id)),
 ke:id=>{const k=ids.indexOf(id)+1;return ids[k]},
 trang:()=>`<p>Mỗi màn hình còn các chức năng ngoài việc chính trong sơ đồ: tra cứu, xem lại, in, xuất, sửa danh mục, thiết lập. Bấm một chức năng để làm thử trên web O-Bee, có chỉ dẫn từng thao tác.</p>`+M.map(m=>`<section><div><h2>${m.t}</h2><small>Demo với ${m.w}</small><small class="vc">Việc chính ở bước ${m.s.map(b=>`<button type="button" data-buoc="${b}">${b}</button>`).join(' ')}</small></div><div class="mfs">${m.f.map(nut).join('')}</div></section>`).join('')}
})();
