/* Mở bản demo (web O-Bee thật chạy trên dữ liệu đã ghi) đúng người, đúng màn hình của từng bước. */
window.MOCK=(function(){
const YEN='Hồ Thị Yến – người đề nghị',THAO='Mai Thị Thảo – Trưởng BP Sales',HA='Lê Thu Hà – Kế toán trưởng',CFO='Phạm Gia Linh – CFO',AN='Nguyễn Văn An – CEO',LAN='Phạm Thị Lan – Thủ quỹ',NAM='Vũ Hoàng Nam – Nhân sự tài chính',MAI='Đỗ Thanh Mai – Kế toán thanh toán';
const OTP=' Khi hỏi mã xác thực, nhập 6 số bất kỳ.';
// bước sơ đồ → các cảnh [luồng ghi, mốc, người, việc cần làm]
const S={
'1':[['dx-main','1',YEN,'Bấm Tạo đề xuất mới, chọn Thanh toán khoản chi, nhập nội dung, chọn người duyệt, nhập khoản mục rồi Gửi phê duyệt.']],
'2':[['dx-main','2',THAO,'Bấm con dấu ở dòng đề xuất, xem hồ sơ rồi Duyệt hồ sơ.'+OTP]],
'3':[['dx-main','3',HA,'Bấm con dấu, chọn nguồn tiền cho từng khoản rồi Duyệt hồ sơ.'+OTP]],
'4':[['dx-main','4',CFO,'Bấm con dấu, xem hồ sơ rồi Duyệt hồ sơ.'+OTP]],
'5':[['dx-main','5',AN,'Bấm con dấu, duyệt cấp cuối.'+OTP]],
'6':[['dx-main','6',LAN,'Phiếu chi do hệ thống tạo nằm ở dòng đầu. Bấm hình con mắt để xem.']],
'7':[['dx-main','7',LAN,'Bấm Xác nhận thực hiện thu / chi, đính file rồi Xác nhận thực hiện.']],
'8':[['dx-main','8',YEN,'Bấm dấu tích Xác nhận đã nhận / đã nộp, đính file rồi Tôi đã nhận tiền.']],
'9':[['dx-main','9',YEN,'Phiếu đã Hoàn thành. Bấm hình con mắt để xem lịch sử xác nhận.']],
'10':[['dx-advance','10',YEN,'Bấm Tạo đề xuất mới, chọn Hoàn ứng, chọn khoản tạm ứng, nhập số thực chi rồi Gửi phê duyệt.']],
'E1':[['dx-withdraw','E1',YEN,'Bấm mũi tên Thu hồi ở dòng đề xuất.'],['dx-withdraw','E1b',YEN,'Đề xuất đã về Nháp. Bấm thùng rác để Hủy đề xuất, nhập lý do.']],
'E2':[['dx-return','E2',THAO,'Bấm con dấu, mở tab Quyết định của bạn, nhập lý do rồi Yêu cầu chỉnh sửa.'+OTP],['dx-return','E2b',YEN,'Bấm bút chì, sửa khoản mục, chọn lại người duyệt rồi Gửi lại phê duyệt (Duyệt từ đầu).'],['dx-return','E2c',THAO,'Đề xuất quay lại cấp duyệt đầu. Bấm con dấu để xem phần đã đổi và duyệt.'+OTP]],
'E3':[['dx-reject','E3',HA,'Bấm con dấu, mở tab Quyết định của bạn, nhập lý do rồi Từ chối.'+OTP],['dx-reject','E3b',YEN,'Đề xuất đã Từ chối và kết thúc. Bấm hình con mắt để xem lý do.']],
'E4':[['dx-short','E4',AN,'Bấm con dấu rồi Duyệt hồ sơ: hệ thống chặn vì nguồn không đủ số dư.'+OTP]],
'E6':[['dx-main','7',LAN,'Bấm Xác nhận thực hiện thu / chi rồi xác nhận khi chưa đính file: hệ thống báo lỗi ngay trên biểu mẫu.']],
'S1':[['dx-main','2',THAO,'Bấm hình chuông ở góc trên để xem thông báo.']],
'S2':[['dx-main','2',THAO,'Bấm con dấu rồi Duyệt hồ sơ để thấy hộp hỏi mã.'+OTP]],
'E5':[['dx-leave','E5',LAN,'Người đề nghị đã nghỉ việc. Bấm dấu tích Xác nhận đã nhận / đã nộp, đính file để xác nhận thay.']],
'S3':[['dx-main','S3',YEN,'Bấm hình máy in ở dòng đề xuất để in Giấy đề nghị thanh toán.']],
'D1':[['dc-main','D1',NAM,'Bấm Tạo điều chỉnh quỹ, chọn nguồn chuyển, nguồn nhận, số tiền, ngày, lý do, người duyệt cấp CEO rồi Tạo & Gửi phê duyệt.']],
'D2':[['dc-main','D2',HA,'Bấm con dấu, xem hai nguồn tiền rồi Duyệt điều chuyển.'+OTP]],
'D3':[['dc-main','D3',CFO,'Bấm con dấu rồi Duyệt điều chuyển.'+OTP]],
'D4':[['dc-main','D4',AN,'Bấm con dấu, duyệt cấp cuối.'+OTP]],
'D5':[['dc-main','D5',MAI,'Bấm Xác nhận đã điều chuyển, đính file xác minh rồi xác nhận.']],
'D6':[['dc-main','D6',MAI,'Bấm hình con mắt, mở tab Điều chuyển để xem biến động số dư hai nguồn.']],
'E8':[['dc-return','E8',HA,'Bấm con dấu, nhập lý do rồi Yêu cầu chỉnh sửa.'+OTP],['dc-return','E8b',NAM,'Bấm bút chì, sửa số tiền, chọn lại người duyệt rồi gửi lại phê duyệt.']],
'E9':[['dc-reject','E9',HA,'Bấm con dấu, nhập lý do rồi Từ chối.'+OTP],['dc-reject','E9b',NAM,'Điều chỉnh đã Từ chối và kết thúc. Bấm hình con mắt để xem lý do.']],
'E7':[['dc-cancel','E7',MAI,'Bấm thùng rác Hủy điều chỉnh, nhập lý do.']],
'C1':[['tl-setup','C1',HA,'Xem danh mục quỹ. Nhóm danh mục, nguồn tiền, loại tiền nằm trong menu Quỹ tiền mặt.']],
'C2':[['tl-setup','C2','Nguyễn Văn An – CEO, chủ công ty','Xem các cấp duyệt, đơn vị áp dụng và mẫu in phiếu của từng tuyến.']],
'C3':[['tl-setup','C3',HA,'Xem cài đặt quỹ và khóa kỳ.']],
'C4':[['tl-setup','C4',HA,'Chuyển các tab để xem từng báo cáo.']]
};
const SITE='https://hoangvanluong2207.github.io/obee-quy-trinh-quy-tien-mat/';
const here=/^(localhost|127\.0\.0\.1|hoangvanluong2207\.github\.io)$/.test(location.hostname);
document.head.insertAdjacentHTML('beforeend',`<style>
.wd{position:fixed;inset:0;z-index:60;display:flex;flex-direction:column;background:#fff}
.wd iframe{flex:1;width:100%;border:0;min-height:0}
.wd-b{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;padding:9px 16px;background:#12233f;color:#fff;font-size:15px;line-height:1.4}
.wd-t{flex:1 1 420px;min-width:0}.wd-t b{display:block;font-size:13px;font-weight:600;color:#ffd58a}
.wd-b button{font:inherit;font-size:14px;font-weight:600;padding:7px 13px;border-radius:8px;border:1px solid #6d83a8;background:transparent;color:#fff;cursor:pointer;white-space:nowrap}
.wd-b select{font:inherit;font-size:14px;font-weight:600;padding:7px 10px;border-radius:8px;border:1px solid #6d83a8;background:#12233f;color:#fff;max-width:min(270px,100%)}.wd-b select:focus-visible{outline:3px solid #ffd58a;outline-offset:2px}.wd-b button.p{background:#fff;color:#12233f;border-color:#fff}.wd-b button:focus-visible{outline:3px solid #ffd58a;outline-offset:2px}
</style>`);
Object.assign(S,MH.S);
let box=null,back=null,guided=true,tu=null;
function close(){if(!box)return;GUIDE.stop();box.remove();box=null;document.body.style.overflow='';if(back)back.focus()}
function open(id,next){
 // Artifact không chứa được cả bản build web, nên mở demo trên trang GitHub Pages.
 if(!here){window.open(SITE+'#demo='+id,'_blank','noopener');return}
 let k=0;const scenes=S[id],F=MH.F[id],ke=F&&MH.ke(id),het=F&&!(ke&&MH.F[ke].i==F.i),sau=F?(het?'Xong':'Chức năng tiếp ›'):'Sang bước tiếp ›';if(!F)tu=id;else if(!box)tu=null;
 if(!box){back=document.activeElement;box=document.createElement('div');box.className='wd';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.setAttribute('aria-label','Demo trên web O-Bee');document.body.appendChild(box);document.body.style.overflow='hidden'}
 function draw(){
  const [tl,step,who,todo]=scenes[k],more=k<scenes.length-1;
  box.innerHTML=`<div class="wd-b"><div class="wd-t"><b>${F?F.man+' · '+F.ten:'Bước '+id}${scenes.length>1?` (${k+1}/${scenes.length})`:''} · Đang là ${who}</b>${todo}</div>${GUIDE.has(id,k)?`<button type="button" data-a="gd" aria-pressed="${guided}">${guided?'Tắt chỉ dẫn':'Bật chỉ dẫn'}</button>`:''}<button type="button" data-a="re">Làm lại</button><button type="button" class="p" data-a="next">${more?'Xem tiếp ›':sau}</button><select data-a="cn" aria-label="Chức năng khác trên màn này"><option value="">Chức năng khác trên màn này</option>${F&&tu?`<option value="${tu}">Về bước ${tu}</option>`:''}${MH.cung(id).map(m=>`<optgroup label="${m.t}">${m.f.map(f=>`<option value="${f[0]}">${f[1]}</option>`).join('')}</optgroup>`).join('')}</select><button type="button" data-a="x">Đóng demo</button></div><iframe title="Web O-Bee, bản demo"></iframe>`;
  const f=box.querySelector('iframe'),go=()=>{f.src='demo/index.html?tl='+tl+'&step='+step+'&t='+Date.now();if(guided)tour()},tour=()=>GUIDE.start(id,k,f,box,a=>a=='again'?go():n.onclick(),more?'Xem tiếp ›':sau),g=box.querySelector('[data-a=gd]');
  GUIDE.stop();const n=box.querySelector('[data-a=next]');go();
  if(g)g.onclick=()=>{guided=!guided;g.textContent=guided?'Tắt chỉ dẫn':'Bật chỉ dẫn';g.setAttribute('aria-pressed',guided);guided?tour():GUIDE.stop()};
  const cn=box.querySelector('[data-a=cn]');if(!MH.cung(id).length)cn.remove();cn.onchange=()=>{const v=cn.value;if(!v)return;MH.F[v]?chucNang(v):mockFrom(v)};
  box.querySelector('[data-a=re]').onclick=go;
  box.querySelector('[data-a=x]').onclick=close;
  n.onclick=()=>{if(more){k++;draw()}else{next();if(box&&box.dataset.id===id)close()}};
  box.dataset.id=id;n.focus();
 }
 draw();
}
addEventListener('keydown',e=>{if(box&&e.key=='Escape'){e.stopPropagation();close()}},true);
return{has:id=>id in S,open,close,isOpen:()=>!!box};
})();
