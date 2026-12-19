/* Mockup bấm được cho từng bước của quy trình Quỹ tiền mặt. Dữ liệu là dữ liệu mẫu, không gọi máy chủ. */
window.MOCK=(()=>{
const css=`
#mk{position:fixed;inset:0;z-index:20;background:#0b0d10e6;display:none;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:10px;font-family:"Be Vietnam Pro",system-ui,sans-serif}
#mk.open{display:flex}
#mk *{box-sizing:border-box}
.mk-win{position:relative;width:min(1280px,100%);height:calc(100% - 64px);background:#f0f2f5;border-radius:10px;overflow:hidden;display:flex;flex-direction:column;color:#1f2329;font-size:13px;line-height:1.45}
.mk-top{height:46px;background:#fff;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;gap:4px;padding:0 14px;flex:none;white-space:nowrap;overflow:hidden}
.mk-top>span{padding:6px 10px;border-radius:6px;color:#333}
.mk-top>span.on{background:#e6efff;color:#1d63ed}
.mk-logo{font-weight:700;font-size:16px;margin-right:16px;display:flex!important;align-items:center;gap:6px}
.mk-logo i{width:24px;height:24px;border-radius:50%;background:#222;border:3px solid #f5b400}
.mk-top .mk-sp{flex:1}
.mk-user{display:flex!important;align-items:center;gap:8px;font-size:12px;color:#555}
.mk-user b{width:28px;height:28px;border-radius:50%;background:#ffe0b3;display:grid;place-items:center;color:#8a5a00}
.mk-tabs{height:36px;background:#fff;border-bottom:1px solid #e5e7eb;display:flex;align-items:flex-end;gap:4px;padding:0 10px;flex:none}
.mk-tabs span{padding:7px 12px;border-radius:6px 6px 0 0}
.mk-tabs span.on{background:#e6efff;color:#1d63ed}
.mk-main{flex:1;display:flex;gap:10px;padding:10px;min-height:0}
.mk-flt{width:220px;background:#fff;border-radius:8px;padding:12px;flex:none}
.mk-flt label{display:block;font-weight:600;margin:12px 0 6px}
.mk-flt div{height:30px;border:1px solid #dcdfe4;border-radius:6px;color:#aaa;padding:5px 10px}
.mk-flt div.v{color:#333}
.mk-list{flex:1;background:#fff;border-radius:8px;padding:12px;display:flex;flex-direction:column;min-width:0;overflow:auto}
.mk-lh{display:flex;align-items:center;gap:8px;margin-bottom:10px}.mk-lh h4{margin:0;font-size:15px;flex:1}
.mk-seg{display:flex;gap:4px;margin-bottom:10px}.mk-seg span{padding:4px 10px;border:1px solid #dcdfe4;border-radius:6px}.mk-seg .on{border-color:#1d63ed;color:#1d63ed;background:#f0f6ff}
table.mk-t{width:100%;border-collapse:collapse}
.mk-t th{background:#e8f0fe;font-weight:600;padding:8px;text-align:left;font-size:12.5px;white-space:nowrap}
.mk-t td{padding:8px;border-bottom:1px solid #eef0f3;vertical-align:middle}
.mk-t .mk-r{text-align:right;white-space:nowrap}
.mk-t tr.new td{background:#fffbe6}
.mk-tag{display:inline-block;padding:1px 8px;border-radius:4px;border:1px solid;font-size:12px;white-space:nowrap}
.t-b{color:#1d63ed;border-color:#9dbdf7;background:#f0f6ff}.t-o{color:#c86400;border-color:#f3c48a;background:#fff8ee}.t-g{color:#2f8a3a;border-color:#a8d8ae;background:#f1fbf2}.t-r{color:#d4380d;border-color:#f3a99b;background:#fff3f0}.t-n{color:#666;border-color:#ccc;background:#f6f6f6}
.mk-b{min-height:32px;padding:0 14px;border-radius:6px;border:1px solid #d0d4da;background:#fff;color:#1f2329;font:inherit;cursor:pointer;white-space:nowrap}
.mk-b.p{background:#1d63ed;border-color:#1d63ed;color:#fff}.mk-b.d{color:#d4380d;border-color:#f3a99b}
.mk-b.sm{min-height:28px;padding:0 10px;font-size:12px}
.mk-b:disabled{opacity:.4;cursor:not-allowed}
.mk-b.hot{box-shadow:0 0 0 3px #ffb02e;animation:mkp 1.4s infinite}
@keyframes mkp{50%{box-shadow:0 0 0 6px #ffb02e55}}
.mk-ov{position:absolute;inset:82px 0 0;background:#0005;display:flex;align-items:flex-start;justify-content:center;padding:20px 16px;overflow:auto}
.mk-ov.top{z-index:2;inset:0;align-items:center}
.mk-dlg{background:#fff;border-radius:10px;width:min(1000px,100%);box-shadow:0 10px 40px #0004;display:flex;flex-direction:column;max-height:100%}
.mk-dlg.s{width:min(460px,100%)}
.mk-dh{display:flex;align-items:center;padding:13px 18px;border-bottom:1px solid #eef0f3;font-size:16px;font-weight:600}
.mk-dh button{margin-left:auto;border:0;background:none;font-size:22px;cursor:pointer;color:#888;line-height:1}
.mk-db{padding:16px 20px;overflow:auto}
.mk-df{display:flex;gap:8px;padding:12px 18px;border-top:1px solid #eef0f3;justify-content:flex-end;flex-wrap:wrap}.mk-df .l{margin-right:auto;display:flex;gap:8px}
.mk-g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px 16px;margin-bottom:12px}
.mk-g.c2{grid-template-columns:repeat(2,1fr)}.mk-g.c4{grid-template-columns:repeat(4,1fr)}
.mk-f{margin-bottom:10px}.mk-g .mk-f{margin:0}
.mk-f>label{display:block;font-weight:500;margin-bottom:5px}.mk-f>label i{color:#d4380d;font-style:normal}
.mk-in{width:100%;height:32px;border:1px solid #d0d4da;border-radius:6px;padding:0 10px;font:inherit;background:#fff;color:inherit}
textarea.mk-in{height:64px;padding:7px 10px;resize:vertical}
.mk-in[readonly]{background:#fafbfc}
.mk-t .mk-in{height:30px}
.mk-err .mk-in,.mk-in.bad{border-color:#d4380d;background:#fff8f6}
.mk-em{color:#d4380d;font-size:12px;margin-top:4px}
.mk-warn{color:#b26a00;font-size:12px;margin-top:4px}
.mk-sec{font-weight:600;margin:14px 0 8px;display:flex;align-items:center;gap:8px}.mk-sec span{font-weight:400;color:#666}
.mk-ph{display:flex;justify-content:space-between;gap:12px;margin-bottom:12px}.mk-ph small{color:#666}.mk-ph h4{margin:4px 0 0;font-size:16px}
.mk-ph .r{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px}.mk-ph .r b{font-size:17px}
table.mk-kv{width:100%;border-collapse:collapse;margin-bottom:12px}.mk-kv th,.mk-kv td{border:1px solid #eef0f3;padding:7px 12px;text-align:left;font-weight:400}.mk-kv th{background:#fafbfc;color:#555;width:17%;white-space:nowrap}
.mk-tb{display:flex;gap:24px;border-bottom:1px solid #eef0f3;margin-bottom:12px}.mk-tb button{border:0;background:none;padding:8px 0;font:inherit;cursor:pointer;color:#444;border-bottom:2px solid transparent;margin-bottom:-1px}.mk-tb .on{color:#1d63ed;border-color:#1d63ed}
.mk-tl{list-style:none;margin:4px 0 0 6px;padding:0 0 0 18px;border-left:2px solid #dfe3e8}.mk-tl li{margin:0 0 12px;position:relative}
.mk-tl li:before{content:'';position:absolute;left:-25px;top:4px;width:8px;height:8px;border-radius:50%;border:2px solid #39a34a;background:#fff}
.mk-tl small{display:block;color:#39a34a}.mk-tl li.w:before{border-color:#1d63ed}.mk-tl li.w small{color:#1d63ed}.mk-tl li.q:before{border-color:#bbb}.mk-tl li.q small{color:#999}.mk-tl li.x:before{border-color:#d4380d}.mk-tl li.x small{color:#d4380d}
.mk-tl em{float:right;color:#888;font-style:normal;font-size:12px}
.mk-files{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.mk-file{padding:4px 8px;border:1px solid #d0d4da;border-radius:4px;background:#fafbfc;font-size:12px}
.mk-up{border:1px dashed #c4c9d0;border-radius:6px;padding:6px 12px;color:#444;cursor:pointer;background:#fafbfc;font:inherit}
.mk-err .mk-up{border-color:#d4380d}
.mk-toast{position:absolute;top:92px;left:50%;transform:translateX(-50%);background:#f1fbf2;border:1px solid #a8d8ae;color:#1e6b28;padding:10px 16px;border-radius:8px;box-shadow:0 6px 20px #0002;z-index:3;width:max-content;max-width:80%;font-weight:500}
.mk-toast.e{background:#fff3f0;border-color:#f3a99b;color:#b42318}.mk-toast.w{background:#fff8ee;border-color:#f3c48a;color:#8a4b00}
.mk-note{background:#f0f6ff;border:1px solid #cfe0fb;border-radius:6px;padding:8px 12px;color:#1d4fa8;margin-bottom:12px}
.mk-res{border:1px solid #a8d8ae;background:#f1fbf2;color:#1e6b28;border-radius:8px;padding:12px 14px;margin-bottom:12px;display:flex;gap:12px;align-items:center}.mk-res.x{border-color:#f3a99b;background:#fff3f0;color:#b42318}.mk-res p{margin:0;flex:1}
.mk-rad{display:flex;gap:16px;align-items:center;height:32px}.mk-rad label{display:flex;gap:6px;align-items:center;font-weight:400}
.mk-otp{letter-spacing:12px;font-size:22px!important;text-align:center;height:48px!important}
.mk-guide{width:min(1280px,100%);display:flex;align-items:center;gap:10px;color:#e7e9ec;font-size:14px;min-height:44px}
.mk-guide p{margin:0;flex:1}.mk-step{background:#ffb02e;color:#222;font-weight:700;padding:3px 8px;border-radius:4px;font-size:12px;white-space:nowrap}
.mk-guide button{min-height:42px;padding:0 14px;border-radius:8px;border:1px solid #ffffff40;background:#ffffff14;color:#fff;font:inherit;cursor:pointer;white-space:nowrap}.mk-guide button.pri{background:#1d63ed;border-color:#1d63ed}
`;
const st=document.createElement('style');st.textContent=css;document.head.append(st);
const root=document.createElement('div');root.id='mk';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label','Mockup màn hình');
document.body.append(root);

/* ---------- dữ liệu mẫu ---------- */
const TODAY='2026-11-28';
const n=x=>Math.round(x).toLocaleString('en-US');
const vnd=x=>n(x)+' VND';
const num=s=>Number(String(s||'').replace(/[^\d]/g,''));
const dmy=s=>s?s.split('-').reverse().join('/'):'';
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const REQ='Nguyễn Hải Đăng',TQ='Trần Mai Anh',KTTT='Bùi Thị Lan',NSTC='Vũ Hoàng Nam';
const DX={code:'DX2600057',type:'Thanh toán khoản chi',title:'Mua bộ kit cảm biến IoT thử nghiệm cho dự án O-MES',dept:'O-MES Dev Depart.',
 lines:[['Mua sắm thiết bị CNTT','Bộ kit cảm biến IoT x 3','28/11/2026',4500000],['Dịch vụ thuê ngoài','Phí vận chuyển và lắp đặt','28/11/2026',350000]]};
const TOTAL=4850000,PC='PC2600038';
const LV=[['Trưởng BP',['Hoàng Đức Long','Trịnh Văn Khoa','Mai Thị Thảo']],['Kế toán trưởng',['Lê Thu Hà','Phan Minh Châu']],['CFO',['Phạm Thanh Hương','Đỗ Quang Huy']],['CEO',['Nguyễn Văn An']]];
const AP=LV.map(l=>l[1][0]);
const SRC=[['Quỹ tiền mặt - Trụ sở chính',186870000],['Quỹ tiền mặt - Chi nhánh',8400000],['Vietcombank - Tài khoản thanh toán',512300000],['Techcombank - Tài khoản vận hành',95000000],['Quỹ tạm ứng - Khối kỹ thuật',3000000]];
const bal=name=>(SRC.find(s=>s[0]==name)||[0,0])[1];
const srcLabel=s=>`${s[0]} (Dư: ${n(s[1])})`;
const SRC1='Quỹ tiền mặt - Trụ sở chính';
const DC={code:'DC2600011',from:'Vietcombank - Tài khoản thanh toán',to:'Quỹ tiền mặt - Trụ sở chính',amt:50000000,want:'2026-12-05',why:'Bổ sung tiền mặt cho quỹ trụ sở chính để chi lương thời vụ tháng 12'};
const DLV=[['Kế toán trưởng','Lê Thu Hà'],['CFO','Phạm Thanh Hương'],['CEO','Nguyễn Văn An']];
const FILES=['bien-nhan-chi-tien.jpg','phieu-chi-ky-nhan.pdf','anh-chup-hoa-don.png','uy-nhiem-chi.pdf','bien-ban-ban-giao.pdf'];
const TC={'Nháp':'t-n','Chờ duyệt':'t-b','Yêu cầu chỉnh sửa':'t-o','Từ chối':'t-r','Đã hủy':'t-n','Chờ giao dịch':'t-o','Chờ người đề nghị':'t-b','Đang giao dịch':'t-b','Hoàn thành':'t-g','Chờ điều chuyển':'t-o'};
const tag=s=>`<span class="mk-tag ${TC[s]||'t-b'}">${s}</span>`;

/* ---------- mảnh giao diện ---------- */
const fld=(lab,inner,req,err,warn)=>`<div class="mk-f ${err?'mk-err':''}"><label>${req?'<i>*</i> ':''}${lab}</label>${inner}${err?`<div class="mk-em">${err}</div>`:''}${warn?`<div class="mk-warn">${warn}</div>`:''}</div>`;
const sel=(b,opts,val,ph)=>`<select class="mk-in" data-bind="${b}"><option value="">${ph||'Chọn'}</option>${opts.map(o=>{const[v,l]=Array.isArray(o)?o:[o,o];return`<option value="${esc(v)}" ${v==val?'selected':''}>${esc(l)}</option>`}).join('')}</select>`;
const inp=(b,v,o='')=>`<input class="mk-in" data-bind="${b}" value="${esc(v)}" ${o}>`;
const ro=v=>`<input class="mk-in" readonly value="${esc(v)}">`;
const ta=(b,v,ph='')=>`<textarea class="mk-in" data-bind="${b}" placeholder="${esc(ph)}">${esc(v)}</textarea>`;
const files=(S,k='files')=>`<div class="mk-files">${S[k].map(f=>`<span class="mk-file">📎 ${f}</span>`).join('')}<button type="button" class="mk-up" data-act="up" data-v="${k}">＋ Tải lên</button></div>`;
const tabs=(S,names)=>`<div class="mk-tb">${names.map((t,i)=>`<button type="button" class="${S.tab==i?'on':''}" data-act="tab" data-v="${i}">${t}</button>`).join('')}</div>`;
const tl=items=>`<ul class="mk-tl">${items.map(([c,who,what,when])=>`<li class="${c}"><em>${when||''}</em><b>${who}</b><small>${what}</small></li>`).join('')}</ul>`;
function table(cols,rows,o={}){return `<table class="mk-t"><thead><tr>${cols.map(c=>`<th class="${c[1]||''}">${c[0]}</th>`).join('')}</tr></thead><tbody>${rows.length?rows.map(r=>`<tr class="${r.cls||''}">${r.map((c,i)=>`<td class="${cols[i][1]||''}">${c}</td>`).join('')}</tr>`).join(''):`<tr><td colspan="${cols.length}" style="text-align:center;color:#999;padding:28px">${o.empty||'Không có dữ liệu'}</td></tr>`}</tbody></table>`}
function list(title,cols,rows,o={}){
 return `<div class="mk-flt"><b>Bộ lọc</b>${(o.flt||[['Từ khóa'],['Loại'],['Trạng thái']]).map(([l,v])=>`<label>${l}</label><div class="${v?'v':''}">${v||'Tất cả'}</div>`).join('')}</div>
 <div class="mk-list"><div class="mk-lh"><h4>${title}</h4>${o.btn||''}</div>${o.res||''}${o.seg?`<div class="mk-seg">${o.seg[0].map((s,i)=>`<span class="${i==o.seg[1]?'on':''}">${s}</span>`).join('')}</div>`:''}${table(cols,rows,o)}</div>`}
const res=(txt,x,btn)=>`<div class="mk-res ${x?'x':''}"><p>${txt}</p>${btn||''}</div>`;
const dxHead=(status,handler)=>`<div class="mk-ph"><div><small>${DX.code} · ${DX.type}</small><h4>${DX.title}</h4></div><div class="r">${tag(status)}<b>${vnd(TOTAL)}</b></div></div>
<table class="mk-kv"><tr><th>Người đề nghị</th><td>${REQ}</td><th>Bộ phận</th><td>${DX.dept}</td></tr><tr><th>Người xử lý hiện tại</th><td>${handler}</td><th>Loại tiền</th><td>VND</td></tr></table>`;
const dcHead=(status,handler)=>`<div class="mk-ph"><div><small>${DC.code} · Điều chỉnh quỹ</small><h4>${DC.why}</h4></div><div class="r">${tag(status)}<b>${vnd(DC.amt)}</b></div></div>
<table class="mk-kv"><tr><th>Người tạo</th><td>${NSTC} (Nhân sự tài chính)</td><th>Thời gian mong muốn</th><td>${dmy(DC.want)}</td></tr><tr><th>Nguồn chuyển</th><td>${DC.from}</td><th>Nguồn nhận</th><td>${DC.to}</td></tr><tr><th>Người xử lý hiện tại</th><td colspan="3">${handler}</td></tr></table>`;
const pcHead=(status,title)=>`<div class="mk-ph"><div><small>${PC} · Phiếu chi</small><h4>${title||DX.title}</h4></div><div class="r">${tag(status)}<b>${vnd(TOTAL)}</b></div></div>
<table class="mk-kv"><tr><th>Mã đề xuất</th><td>${DX.code}</td><th>Người nhận</th><td>${REQ}</td></tr><tr><th>Nguồn tiền</th><td colspan="3">${SRC1} (Dư: ${n(bal(SRC1))})</td></tr></table>`;
function apBlock(S){
 return `<div class="mk-sec">Người phê duyệt <span>– người đề nghị tự chọn cho từng cấp, duyệt lần lượt từ cấp 1</span></div><div class="mk-g c4">${LV.map((l,i)=>fld(`Cấp ${i+1} · ${l[0]}`,sel('ap.'+i,l[1],S.ap[i],'Chọn người duyệt'),1,S.e.ap&&!S.ap[i]?'Chưa chọn người duyệt':'')).join('')}</div>`}
function dxLines(){return table([['#'],['Khoản thu / chi'],['Lý do / Diễn giải'],['Ngày mong muốn'],['Số tiền','mk-r'],['Chứng từ']],
 [...DX.lines.map((l,i)=>[i+1,l[0],l[1],l[2],n(l[3]),i==0?'<span class="mk-file">📎 hoa-don-thiet-bi.png</span>':'']),['','','','<b>Tổng cộng</b>',`<b>${vnd(TOTAL)}</b>`,'']])}
function dxForm(S,note){return `${note||''}<div class="mk-g">${fld('Mã đề xuất',ro('Hệ thống tự sinh'))}${fld('Loại đề xuất',ro(DX.type),1)}${fld('Loại tiền',ro('VND (Việt Nam Đồng)'),1)}</div>
 ${fld('Nội dung đề xuất',ro(DX.title),1)}<div class="mk-sec">Danh sách khoản mục <span>(2 khoản)</span></div>${dxLines()}${apBlock(S)}`}
const otpDlg=S=>`<div class="mk-ov top"><div class="mk-dlg s"><div class="mk-dh">Xác thực hai lớp<button type="button" data-act="otpno" aria-label="Đóng">×</button></div><div class="mk-db">
 <p style="margin:0 0 12px">Nhập mã 6 số trong ứng dụng Google Authenticator hoặc Microsoft Authenticator để xác nhận quyết định.</p>
 ${fld('Mã xác thực',`<input class="mk-in mk-otp" data-bind="code" inputmode="numeric" maxlength="6" autocomplete="one-time-code" value="${esc(S.code)}">`,1,S.e.otp?'Mã xác thực không đúng hoặc đã được dùng.':'')}
 <p style="color:#888;font-size:12px;margin:6px 0 0">Mockup: nhập 6 chữ số bất kỳ.</p></div>
 <div class="mk-df"><button type="button" class="mk-b" data-act="otpno">Hủy</button><button type="button" class="mk-b p hot" data-act="otpok">Xác nhận</button></div></div></div>`;
const firstErr=e=>Object.values(e).find(v=>typeof v=='string');

/* ---------- màn duyệt (dùng chung cho đề xuất và điều chỉnh) ---------- */
function approve(c){
 // c: {dc, L, focus:'ok'|'ret'|'rej', block, after:'req', hint, srcPick}
 const lv=c.dc?DLV:LV.map((l,i)=>[l[0],AP[i]]);const me=lv[c.L];
 const last=c.L==lv.length-1;
 const BS='Quỹ tạm ứng - Khối kỹ thuật';
 return {init:()=>({k:c.start||'list',tab:c.dc||c.block||c.L==1?0:2,src:c.block?[BS,BS]:c.L>1?[SRC1,SRC1]:['',''],note:c.note||'',ap:[...AP],from:DC.from,to:DC.to,amt:n(DC.amt),want:DC.want,why:DC.why,files:['de-nghi-bo-sung-quy.pdf'],e:{}}),
 view:S=>{
  const user=[me[1],me[0]];
  const hist=()=>tl([['',c.dc?NSTC:REQ,c.dc?'Gửi yêu cầu':'Gửi phê duyệt','28/11/2026 09:20'],...lv.map((l,i)=>i<c.L?['',`${l[1]} · ${l[0]}`,'Đã duyệt',`28/11/2026 09:${31+i*7}`]:i==c.L?['w',`${l[1]} · ${l[0]}`,'Đang chờ duyệt','']:['q',`${l[1]} · ${l[0]}`,'Chưa đến lượt',''])]);
  let rows=[],dlg=null,result='';
  const pending=S.k=='list'||S.k=='dlg';
  if(pending)rows=[[`<b>${c.dc?DC.code:DX.code}</b>`,c.dc?NSTC:REQ,c.dc?DC.why:DX.title,vnd(c.dc?DC.amt:TOTAL),`Cấp ${c.L+1} · ${me[0]}`,`<button type="button" class="mk-b sm ${S.k=='list'?'hot':''}" data-act="open">Xử lý phê duyệt</button>`]];
  if(S.k=='done')result=res(S.msg,S.res!='ok',S.res=='ret'&&c.after?`<button type="button" class="mk-b p hot" data-act="toReq">Xem phía ${c.dc?'người tạo':'người đề nghị'} ›</button>`:'');
  if(S.k=='dlg'){
   let body;
   if(c.dc){
    const t=[()=>`<table class="mk-kv"><tr><th>Số tiền điều chuyển</th><td>${vnd(DC.amt)}</td></tr><tr><th>Lý do</th><td>${DC.why}</td></tr><tr><th>Chứng từ</th><td><span class="mk-file">📎 de-nghi-bo-sung-quy.pdf</span></td></tr></table>`,
     ()=>table([['Nguồn tiền'],['Số dư hiện tại','mk-r'],['Sau điều chuyển (dự kiến)','mk-r']],[[DC.from+' (nguồn chuyển)',n(bal(DC.from)),n(bal(DC.from)-DC.amt)],[DC.to+' (nguồn nhận)',n(bal(DC.to)),n(bal(DC.to)+DC.amt)]])+`<p style="color:#666;margin:8px 0 0">Hệ thống kiểm tra lại số dư nguồn chuyển ở mỗi lượt duyệt. Tổng quỹ không đổi.</p>`,
     hist,()=>fld('Ý kiến / Ghi chú phê duyệt',ta('note',S.note,'Bắt buộc khi Yêu cầu chỉnh sửa hoặc Từ chối'),0,S.e.note)];
    body=dcHead('Chờ duyệt',`${me[1]} (${me[0]})`)+tabs(S,['Thông tin','Nguồn tiền','Lịch sử phê duyệt','Quyết định của bạn'])+t[S.tab]();
   }else{
    const srcCol=c.L>=1;
    const lines=()=>{const sum={};DX.lines.forEach((l,i)=>{if(S.src[i])sum[S.src[i]]=(sum[S.src[i]]||0)+l[3]});
     return table([['STT'],['Khoản thu / chi'],['Lý do / Diễn giải'],['Ngày mong muốn'],['Số tiền','mk-r'],...(srcCol?[['Nguồn tiền']]:[])],
     [...DX.lines.map((l,i)=>[i+1,l[0],l[1],l[2],n(l[3]),...(srcCol?[c.L==1&&!c.block?`<div class="${S.e.src&&!S.src[i]?'mk-err':''}">${sel('src.'+i,SRC.map(s=>[s[0],srcLabel(s)]),S.src[i],'Chọn nguồn tiền')}${S.src[i]&&sum[S.src[i]]>bal(S.src[i])?`<div class="mk-warn">Cảnh báo: nguồn dư ${n(bal(S.src[i]))}, thấp hơn tổng chi ${n(sum[S.src[i]])}. Vẫn duyệt được; cấp cuối sẽ chặn nếu còn thiếu.</div>`:''}</div>`:S.src[i]]:[])]),
      ['','','','<b>Tổng cộng</b>',`<b>${vnd(TOTAL)}</b>`,...(srcCol?['']:[])]])+(c.L==1&&!c.block?'<p style="color:#666;margin:8px 0 0">Kế toán trưởng chọn nguồn cho từng khoản khi duyệt. Mỗi nguồn sinh một phiếu.</p>':'')};
    const t=[lines,()=>hist()+`<p style="color:#666;margin:0">Người duyệt từng cấp do người đề nghị chọn lúc gửi.</p>`,()=>fld('Ý kiến / Ghi chú phê duyệt',ta('note',S.note,'Bắt buộc khi Yêu cầu chỉnh sửa hoặc Từ chối'),0,S.e.note)];
    body=dxHead('Chờ duyệt',`${me[1]} (${me[0]})`)+tabs(S,['Khoản mục (2)','Lịch sử phê duyệt','Quyết định của bạn'])+t[S.tab]();
   }
   const f=c.focus||'ok';
   dlg={t:'Xử lý phê duyệt',b:body,f:`<div class="l"><button type="button" class="mk-b d ${f=='rej'?'hot':''}" data-act="dec" data-v="rej">⊘ Từ chối</button><button type="button" class="mk-b ${f=='ret'?'hot':''}" data-act="dec" data-v="ret">↶ Yêu cầu chỉnh sửa</button></div><button type="button" class="mk-b p ${f=='ok'?'hot':''}" data-act="dec" data-v="ok">✓ Duyệt hồ sơ</button>`};
  }
  if(S.k=='req'||S.k=='edit'||S.k=='resent')return reqSide(S,c);
  return {user,page:c.dc?'Điều chỉnh quỹ':'Phê duyệt đề xuất',
   main:list(c.dc?'Duyệt điều chỉnh quỹ':'Phê duyệt đề xuất',[['Mã'],[c.dc?'Người tạo':'Người đề nghị'],['Nội dung'],['Số tiền','mk-r'],['Cấp hiện tại'],['Thao tác']],rows,{flt:[['Phạm vi','Chờ tôi duyệt'],['Từ khóa'],['Cấp duyệt hiện tại']],res:result,empty:'Không còn chứng từ chờ bạn duyệt'}),
   dlg,hint:S.k=='list'?`Đăng nhập là <b>${me[1]}</b> (${me[0]}). Chứng từ chỉ hiện ở Chờ tôi duyệt của người được chọn cho cấp này. Bấm <b>Xử lý phê duyệt</b>.`:S.k=='dlg'?c.hint:S.hint,done:S.k=='done'&&!(S.res=='ret'&&c.after)}},
 act:{open:S=>{S.k='dlg'},
  dec:(S,v)=>{S.e={};
   if(v!='ok'&&!S.note.trim()){S.e.note='Nhập ý kiến trước khi '+(v=='rej'?'từ chối.':'yêu cầu chỉnh sửa.');S.tab=c.dc?3:2;S.toast=['e',S.e.note];return}
   if(v=='ok'&&!c.dc&&c.L==1&&!S.src.every(Boolean)){S.e.src=1;S.tab=0;S.toast=['e','Chọn nguồn tiền cho mọi khoản trước khi duyệt.'];return}
   if(v=='ok'&&c.block){S.toast=['e',`Nguồn tiền ${BS} không đủ số dư. (Dư: ${n(bal(BS))} VND – cần ${n(TOTAL)} VND)`];S.hint='Đề xuất giữ nguyên ở cấp CEO. Bổ sung tiền bằng Điều chỉnh quỹ rồi duyệt lại, hoặc Yêu cầu chỉnh sửa để Kế toán trưởng chọn nguồn khác ở vòng mới.';S.blocked=1;return}
   S.otp=v},
  fin:(S,v)=>{S.k='done';S.res=v;const who=c.dc?NSTC:REQ;
   S.msg=v=='ok'?(last?(c.dc?'Đã duyệt cấp cuối. Điều chỉnh sang <b>Chờ điều chuyển</b>; Kế toán thanh toán nhận thông báo. Số dư hai nguồn chưa đổi.':`Đã duyệt cấp cuối. Nguồn đủ số dư → đề xuất sang <b>Chờ giao dịch</b>, hệ thống tạo phiếu chi <b>${PC}</b> và báo Thủ quỹ.`):`Đã duyệt. Chứng từ chuyển sang cấp ${c.L+2}: <b>${lv[c.L+1][1]}</b> (${lv[c.L+1][0]}), người này nhận thông báo cần duyệt.`)
    :v=='ret'?`Đã trả về. Chứng từ sang <b>Yêu cầu chỉnh sửa</b>; ${who} nhận thông báo "Bị trả về" kèm lý do.`
    :`Hệ thống ghi nhận <b>Từ chối</b>: chứng từ kết thúc, không mở lại; ${who} nhận thông báo "Bị từ chối" kèm lý do.`;
   S.hint=v=='ok'?'Chữ ký của bạn đã vào Lịch sử phê duyệt. Chứng từ rời danh sách Chờ tôi duyệt.':v=='ret'?'Trả về được ở mọi cấp. Vòng cũ giữ làm lịch sử.':'Từ chối là kết thúc; muốn làm lại thì lập chứng từ mới.';
   S.toast=[v=='ok'?'':'w',v=='ok'?'Đã ghi quyết định.':v=='ret'?'Đã yêu cầu chỉnh sửa.':'Đã từ chối.']},
  x:S=>{S.k=S.k=='edit'?'req':'list'},
  toReq:S=>{S.k='req'},
  edit:S=>{S.k='edit'},
  resend:S=>{if(!c.dc&&!S.ap.every(Boolean)){S.e.ap=1;S.toast=['e','Chưa gửi được: còn cấp chưa chọn người duyệt.'];return}S.k='resent';
   S.toast=['',c.dc?'Đã gửi lại. Vòng 2 bắt đầu từ Kế toán trưởng Lê Thu Hà.':`Đã gửi lại. Vòng 2 bắt đầu từ cấp 1: ${S.ap[0]} nhận thông báo cần duyệt.`]},
 }}}
function reqSide(S,c){
 const who=c.dc?NSTC:REQ;const st=S.k=='resent'?'Chờ duyệt':'Yêu cầu chỉnh sửa';
 const rows=[[`<b>${c.dc?DC.code:DX.code}</b>`,c.dc?DC.why:DX.title,vnd(c.dc?DC.amt:TOTAL),tag(st),S.k=='resent'?(c.dc?'Kế toán trưởng – Lê Thu Hà':`Trưởng BP – ${S.ap[0]}`):`<span style="color:#c86400">Lý do: ${esc(S.note)}</span>`,S.k=='req'?'<button type="button" class="mk-b sm hot" data-act="edit">Sửa</button>':'']];
 let dlg=null;
 if(S.k=='edit')dlg=c.dc?{t:'Sửa điều chỉnh quỹ',b:`<div class="mk-note">Bị trả về: “${esc(S.note)}”</div>`+dcForm(S),f:`<button type="button" class="mk-b" data-act="x">Hủy bỏ</button><button type="button" class="mk-b p hot" data-act="resend">Gửi lại phê duyệt</button>`}
  :{t:'Sửa đề xuất quỹ tiền mặt',b:dxForm(S,`<div class="mk-note">Bị trả về: “${esc(S.note)}”. Tab So sánh thay đổi sẽ hiện bản lúc bị trả về và bản mới. Nguồn tiền đã chọn bị xóa, Kế toán trưởng chọn lại ở vòng mới.</div>`),f:`<button type="button" class="mk-b" data-act="x">Đóng</button><button type="button" class="mk-b p hot" data-act="resend">Gửi lại phê duyệt</button>`};
 return {user:[who,c.dc?'Nhân sự tài chính':'Người đề nghị'],page:c.dc?'Điều chỉnh quỹ':'Quản lý đề xuất',
  main:list(c.dc?'Điều chỉnh quỹ':'Quản lý đề xuất',[['Mã'],['Nội dung'],['Số tiền','mk-r'],['Trạng thái'],['Đang chờ / Ghi chú'],['Thao tác']],rows),dlg,
  hint:S.k=='req'?`Đăng nhập là <b>${who}</b>. Chứng từ ở Yêu cầu chỉnh sửa kèm lý do. Bấm <b>Sửa</b>.`:S.k=='edit'?'Sửa nội dung rồi bấm <b>Gửi lại phê duyệt</b>. Vòng mới duyệt lại từ cấp đầu.':'Vòng duyệt mới đã bắt đầu từ cấp đầu; vòng cũ giữ trong Lịch sử phê duyệt.',
  done:S.k=='resent'}}

/* ---------- điều chỉnh quỹ: biểu mẫu ---------- */
function dcForm(S){
 const from=S.from&&SRC.find(s=>s[0]==S.from);
 return `<div class="mk-g c2">${fld('Nguồn chuyển (Nguồn đi)',sel('from',SRC.map(s=>[s[0],srcLabel(s)]),S.from,'Chọn nguồn chuyển'),1,S.e.from)}
 ${fld('Nguồn nhận (Nguồn đến)',sel('to',SRC.filter(s=>s[0]!=S.from).map(s=>[s[0],srcLabel(s)]),S.to,'Chọn nguồn nhận'),1,S.e.to)}
 ${fld('Số tiền điều chuyển',inp('amt',S.amt,'inputmode="numeric" placeholder="0"'),1,S.e.amt,from&&num(S.amt)>from[1]&&!S.e.amt?`Vượt số dư nguồn chuyển (Dư: ${n(from[1])}).`:'')}
 ${fld('Thời gian mong muốn',inp('want',S.want,'type="date"'),1)}</div>
 ${fld('Lý do điều chuyển',ta('why',S.why,'Tối đa 1000 ký tự'),1,S.e.why)}
 ${fld('Hồ sơ chứng từ đính kèm',files(S),0)}
 <div class="mk-note">Tuyến duyệt cố định: Kế toán trưởng → CFO → CEO (Chủ công ty cấu hình). Tuyến này không có bước chọn nguồn tiền.</div>`}

/* ---------- các màn theo bước ---------- */
const SCR={};
// Bước 1: lập đề xuất, tự chọn người duyệt
SCR['1']={init:()=>({k:'form',ap:['','','',''],e:{}}),
 view:S=>{const rows=S.k=='sent'||S.k=='draft'?[Object.assign([`<b>${DX.code}</b>`,DX.type,DX.title,vnd(TOTAL),tag(S.k=='sent'?'Chờ duyệt':'Nháp'),S.k=='sent'?`Trưởng BP – ${S.ap[0]}`:'–',S.k=='draft'?'<button type="button" class="mk-b sm hot" data-act="new">Sửa</button>':''],{cls:'new'})]:[];
  return {user:[REQ,'Người đề nghị'],page:'Quản lý đề xuất',
   main:list('Quản lý đề xuất',[['Mã đề xuất'],['Loại'],['Nội dung'],['Tổng tiền','mk-r'],['Trạng thái'],['Đang chờ'],['Thao tác']],rows,{btn:`<button type="button" class="mk-b p ${S.k=='empty'?'hot':''}" data-act="new">＋ Tạo đề xuất</button>`}),
   dlg:S.k=='form'?{t:'Tạo đề xuất quỹ tiền mặt',b:dxForm(S),f:`<button type="button" class="mk-b" data-act="x">Đóng</button><button type="button" class="mk-b" data-act="draft">Lưu nháp</button><button type="button" class="mk-b p ${S.ap.every(Boolean)?'hot':''}" data-act="send">Gửi phê duyệt</button>`}:null,
   hint:S.k=='form'?'Nội dung và khoản mục đã điền sẵn. Chọn <b>người duyệt cho đủ bốn cấp</b> rồi bấm <b>Gửi phê duyệt</b>. Thử bấm Gửi khi còn thiếu cấp để xem hệ thống chặn.'
    :S.k=='sent'?`Đề xuất ở Chờ duyệt; cột Đang chờ cho biết ai giữ lượt. ${S.ap[0]} nhận thông báo cần duyệt.`:S.k=='draft'?'Nháp chỉ người đề nghị thấy, chưa kiểm tra đủ trường. Bấm <b>Sửa</b> để gửi.':'Bấm <b>Tạo đề xuất</b>.',done:S.k=='sent'}},
 act:{x:S=>{S.k='empty'},new:S=>{S.k='form'},draft:S=>{S.k='draft';S.toast=['','Đã lưu nháp.']},
  send:S=>{if(!S.ap.every(Boolean)){S.e.ap=1;S.toast=['e','Chưa gửi được: còn cấp chưa chọn người duyệt.'];return}S.e={};S.k='sent';S.toast=['',`Đã gửi phê duyệt. Mã đề xuất ${DX.code}.`]}}};
// E1: thu hồi hoặc hủy
SCR['E1']={init:()=>({k:'list',st:'Chờ duyệt',why:'',e:{}}),
 view:S=>{const can=S.st=='Chờ duyệt';
  const rows=[[`<b>${DX.code}</b>`,DX.title,vnd(TOTAL),tag(S.st),S.st=='Chờ duyệt'?'Trưởng BP – Hoàng Đức Long (chưa duyệt)':S.st=='Đã hủy'?`Lý do hủy: ${esc(S.why)}`:'–',
    S.st=='Đã hủy'?'':S.st=='Nháp'?'<button type="button" class="mk-b sm" data-act="send">Gửi lại</button> <button type="button" class="mk-b sm d" data-act="cancel">Hủy</button>':`<button type="button" class="mk-b sm ${S.k=='list'?'hot':''}" data-act="pull">Thu hồi</button> <button type="button" class="mk-b sm d" data-act="cancel">Hủy</button>`],
   ['<b>DX2600052</b>','Thuê xe đưa đón khách hội thảo',vnd(7200000),tag('Chờ duyệt'),'CFO – Phạm Thanh Hương (đã qua 2 cấp)','<button type="button" class="mk-b sm" disabled title="Đã có cấp duyệt">Thu hồi</button> <button type="button" class="mk-b sm d" disabled title="Đã có cấp duyệt">Hủy</button>']];
  return {user:[REQ,'Người đề nghị'],page:'Quản lý đề xuất',main:list('Quản lý đề xuất',[['Mã đề xuất'],['Nội dung'],['Tổng tiền','mk-r'],['Trạng thái'],['Đang chờ / Ghi chú'],['Thao tác']],rows),
   dlg:S.k=='pull'?{t:'Thu hồi đề xuất',s:1,b:`<p style="margin:0">Thu hồi <b>${DX.code}</b> về Nháp để sửa? Người duyệt không nhận thông báo.</p>`,f:'<button type="button" class="mk-b" data-act="x">Không</button><button type="button" class="mk-b p hot" data-act="pullok">Thu hồi</button>'}
    :S.k=='cancel'?{t:'Hủy đề xuất',s:1,b:fld('Lý do hủy',ta('why',S.why),1,S.e.why)+'<p style="color:#666;margin:6px 0 0">Hủy là kết thúc, không mở lại.</p>',f:'<button type="button" class="mk-b" data-act="x">Không</button><button type="button" class="mk-b d hot" data-act="cancelok">Hủy đề xuất</button>'}:null,
   hint:can?'Chưa cấp nào duyệt nên <b>Thu hồi</b> và <b>Hủy</b> còn bấm được. Dòng DX2600052 đã có cấp duyệt nên hai nút mờ.':S.st=='Nháp'?'Đề xuất về Nháp, sửa rồi gửi lại như bước 1; hoặc thử <b>Hủy</b> (phải nhập lý do).':'Đề xuất Đã hủy; người duyệt đang đến lượt nhận thông báo "Đã bị hủy".',done:S.st=='Đã hủy'}},
 act:{pull:S=>{S.k='pull'},pullok:S=>{S.k='list';S.st='Nháp';S.toast=['','Đã thu hồi về Nháp.']},cancel:S=>{S.k='cancel'},send:S=>{S.st='Chờ duyệt';S.toast=['','Đã gửi lại phê duyệt.']},
  cancelok:S=>{if(!S.why.trim()){S.e.why='Nhập lý do hủy.';return}S.e={};S.k='list';S.st='Đã hủy';S.toast=['w','Đã hủy đề xuất.']},x:S=>{S.k='list'}}};
SCR['2']=approve({L:0,hint:'Xem tab Khoản mục và Lịch sử. Bấm <b>Duyệt hồ sơ</b>, rồi nhập mã 6 số. Trả về và Từ chối bắt buộc nhập ý kiến.'});
SCR['3']=approve({L:1,hint:'Kế toán trưởng <b>chọn nguồn tiền cho từng khoản</b> rồi Duyệt. Thử chọn "Quỹ tạm ứng - Khối kỹ thuật" để thấy cảnh báo thiếu số dư (chỉ cảnh báo ở cấp này).'});
SCR['4']=approve({L:2,hint:'CFO xem nguồn đã chọn (không đổi được ở cấp này) và bấm <b>Duyệt hồ sơ</b>.'});
SCR['5']=approve({L:3,hint:'CEO là cấp cuối. Duyệt xong hệ thống kiểm tra số dư và tạo phiếu.'});
SCR['S2']=approve({L:0,start:'dlg',hint:'Mọi quyết định Duyệt, Yêu cầu chỉnh sửa, Từ chối đều hỏi mã 6 số. Bấm <b>Duyệt hồ sơ</b> rồi thử nhập mã thiếu số.'});
SCR['E2']=approve({L:2,focus:'ret',after:'req',note:'',hint:'Nhập ý kiến ở tab Quyết định của bạn rồi bấm <b>Yêu cầu chỉnh sửa</b>. Thử bấm khi chưa nhập ý kiến.'});
SCR['E3']=approve({L:2,focus:'rej',hint:'Nhập lý do ở tab Quyết định của bạn rồi bấm <b>Từ chối</b>. Hệ thống ghi nhận và kết thúc đề xuất.'});
SCR['E4']=approve({L:3,block:1,start:'dlg',hint:'Kế toán trưởng đã chọn nguồn Quỹ tạm ứng - Khối kỹ thuật (dư 3,000,000) cho cả hai khoản. Bấm <b>Duyệt hồ sơ</b> để thấy hệ thống chặn ở cấp cuối.'});
// Bước 6: phiếu tự tạo
const pcRows=(st,act,who)=>[Object.assign([`<b>${PC}</b>`,'Phiếu chi',vnd(TOTAL),tag(st),who||REQ,SRC1,act],{cls:'new'}),
 ['<b>PT2600008</b>','Phiếu thu',vnd(60000000),tag('Chờ giao dịch'),'Đinh Công Sơn','Vietcombank - Tài khoản thanh toán',''],
 ['<b>PC2600037</b>','Phiếu chi',vnd(25000000),tag('Chờ giao dịch'),'Kiều Đức Thắng','Vietcombank - Tài khoản thanh toán','']];
const pcCols=[['Mã bút toán'],['Loại'],['Tổng tiền','mk-r'],['Trạng thái'],['Người nộp / nhận'],['Nguồn tiền quỹ'],['Thao tác']];
const pcFlt={flt:[['Từ khóa'],['Loại bút toán'],['Nguồn quỹ tiền mặt'],['Trạng thái thực hiện']]};
SCR['6']={init:()=>({k:'list',e:{}}),
 view:S=>({user:[TQ,'Thủ quỹ'],page:'Bút toán Thu - Chi',main:list('Danh sách bút toán Thu - Chi',pcCols,pcRows('Chờ giao dịch','<button type="button" class="mk-b sm hot" data-act="v">Xem</button>'),pcFlt),
  dlg:S.k=='v'?{t:'Chi tiết bút toán',b:pcHead('Chờ giao dịch')+dxLines(),f:'<button type="button" class="mk-b" data-act="x">Đóng</button>'}:null,
  hint:`Sau khi CEO duyệt, hệ thống tự tạo phiếu chi <b>${PC}</b> cho nguồn ${SRC1} (mỗi nguồn một phiếu) và báo Thủ quỹ. Bấm <b>Xem</b> để mở phiếu.`,done:true}),
 act:{v:S=>{S.k='v'},x:S=>{S.k='list'}}};
// Bước 7 và E6: Thủ quỹ xác nhận
function treasurer(hint){return{init:()=>({k:'list',chk:[true,true],amt:['4,500,000','350,000'],m:'Tiền mặt',d:TODAY,why:'',files:[],e:{}}),
 view:S=>{const st=S.k=='done'?(S.chk.every(Boolean)?'Chờ người đề nghị':'Đang giao dịch'):'Chờ giao dịch';
  const body=()=>pcHead('Chờ giao dịch')+`<div class="${S.e.chk||S.e.amt?'mk-err':''}">${table([['✓'],['Khoản mục'],['Lý do / Diễn giải'],['Số tiền đã duyệt','mk-r'],['Số tiền thực tế','mk-r']],
   DX.lines.map((l,i)=>[`<input type="checkbox" data-bind="chk.${i}" ${S.chk[i]?'checked':''} aria-label="Đã thực hiện khoản ${i+1}">`,l[0],l[1],n(l[3]),`<input class="mk-in ${S.e.amt&&num(S.amt[i])!=l[3]&&S.chk[i]?'bad':''}" style="text-align:right;width:130px" data-bind="amt.${i}" value="${esc(S.amt[i])}">`]))}${S.e.chk?`<div class="mk-em">${S.e.chk}</div>`:''}${S.e.amt?`<div class="mk-em">${S.e.amt}</div>`:''}</div>
   <div class="mk-sec">Thông tin giao dịch</div><div class="mk-g c2">${fld('Phương thức',`<div class="mk-rad">${['Tiền mặt','Chuyển khoản'].map(m=>`<label><input type="radio" name="mkm" data-bind="m" value="${m}" ${S.m==m?'checked':''}>${m}</label>`).join('')}</div>`,1)}
   ${fld('Ngày giao dịch thực tế',inp('d',S.d,'type="date"'),1,S.e.d)}</div>
   ${S.d!=TODAY?fld('Lý do ngày giao dịch khác ngày mong muốn (28/11/2026)',ta('why',S.why),1,S.e.why):''}
   ${fld('File xác minh (1 – 20 file)',files(S),1,S.e.files)}`;
  return {user:[TQ,'Thủ quỹ'],page:'Bút toán Thu - Chi',main:list('Danh sách bút toán Thu - Chi',pcCols,pcRows(st,S.k=='done'?'':`<button type="button" class="mk-b sm ${S.k=='list'?'hot':''}" data-act="open">Thực hiện</button>`),{...pcFlt,res:S.k=='done'?res(`Đã xác nhận. ${REQ} nhận thông báo "${PC} chờ bạn xác nhận". Số dư nguồn <b>chưa đổi</b> cho tới khi người đề nghị xác nhận.`):''}),
   dlg:S.k=='dlg'?{t:'Xác nhận thực hiện thu / chi thực tế',b:body(),f:'<button type="button" class="mk-b" data-act="x">Hủy</button><button type="button" class="mk-b p hot" data-act="ok">Xác nhận thực hiện</button>'}:null,
   hint:S.k=='list'?'Đăng nhập là <b>Thủ quỹ</b>. Chi tiền thật xong thì bấm <b>Thực hiện</b> ở dòng phiếu.':S.k=='dlg'?hint:'Xác nhận thứ nhất xong. Không cần mã 6 số.',done:S.k=='done'}},
 act:{open:S=>{S.k='dlg'},x:S=>{S.k='list'},
  ok:S=>{const e={};
   if(!S.chk.some(Boolean))e.chk='Tích ít nhất một khoản đã thực hiện.';
   else if(DX.lines.some((l,i)=>S.chk[i]&&num(S.amt[i])!=l[3]))e.amt='Khoản chi phải đúng bằng số tiền đã duyệt.';
   if(!S.d)e.d='Nhập ngày giao dịch.';else if(S.d>TODAY)e.d='Ngày giao dịch không được ở tương lai.';else if(S.d<'2026-11-01')e.d='Ngày giao dịch thuộc kỳ đã khóa.';
   if(S.d&&S.d!=TODAY&&!S.why.trim())e.why='Hãy nhập lý do ngày giao dịch khác ngày mong muốn.';
   if(!S.files.length)e.files='Tải lên ít nhất một file xác minh';
   S.e=e;if(Object.keys(e).length){S.toast=['e',firstErr(e)];return}
   S.k='done';S.toast=['','Đã xác nhận thực hiện.']}}}}
SCR['7']=treasurer('Tích khoản đã chi, kiểm tra số tiền, phương thức, ngày giao dịch; bấm <b>＋ Tải lên</b> để đính file xác minh rồi <b>Xác nhận thực hiện</b>.');
SCR['E6']=treasurer('Thử từng lỗi rồi bấm <b>Xác nhận thực hiện</b>: bỏ trống file, sửa số tiền, chọn ngày sau 28/11/2026, hoặc một ngày tháng 10 (kỳ đã khóa).');
// Bước 8 và E5: xác nhận thứ hai
function second(behalf){return{init:()=>({k:'list',files:[],note:'',e:{}}),
 view:S=>{const user=behalf?[TQ,'Thủ quỹ']:[REQ,'Người đề nghị'];const st=S.k=='done'?'Hoàn thành':'Chờ người đề nghị';
  const body=pcHead(st)+table([['Khoản mục'],['Lý do / Diễn giải'],['Số tiền thực tế','mk-r'],['Phương thức'],['Ngày giao dịch'],['File của Thủ quỹ']],DX.lines.map(l=>[l[0],l[1],n(l[3]),'Tiền mặt','28/11/2026','<span class="mk-file">📎 phieu-chi-ky-nhan.pdf</span>']))
   +`<div class="mk-sec">Xác nhận của ${behalf?'Thủ quỹ (thay người đề nghị đã nghỉ việc)':'bạn'}</div>${fld('File xác minh (1 – 20 file)',files(S),1,S.e.files)}${fld('Ghi chú',ta('note',S.note,'Không bắt buộc'))}
   <p style="color:#666;margin:0">Không sửa được số tiền, ngày, phương thức. Thấy sai thì không xác nhận và trao đổi với Thủ quỹ.</p>`;
  return {user,page:'Bút toán Thu - Chi',
   main:list('Danh sách bút toán Thu - Chi',pcCols,pcRows(st,S.k=='done'?'':`<button type="button" class="mk-b sm ${S.k=='list'?'hot':''}" data-act="open">${behalf?'Xác nhận thay':'Xác nhận'}</button>`,behalf?`${REQ} <span class="mk-tag t-n">Đã nghỉ việc</span>`:REQ),
    {...pcFlt,res:S.k=='done'?res(`Khoản <b>Hoàn thành</b>. Sổ quỹ thêm 2 dòng chi; số dư ${SRC1} còn <b>${vnd(bal(SRC1)-TOTAL)}</b>.${behalf?` Người xác nhận ghi là Thủ quỹ ${TQ}.`:''}`):''}),
   dlg:S.k=='dlg'?{t:behalf?'Xác nhận đã nhận thay người đề nghị':'Xác nhận giao dịch của người đề nghị',b:body,f:`<button type="button" class="mk-b" data-act="x">Hủy</button><button type="button" class="mk-b p hot" data-act="ok">${behalf?'Xác nhận đã nhận':'Tôi đã nhận tiền'}</button>`}:null,
   hint:S.k=='list'?(behalf?'Người đề nghị đã nghỉ việc nên chỉ còn xem. Thủ quỹ bấm <b>Xác nhận thay</b> để phiếu không bị treo.':`Đăng nhập là <b>${REQ}</b>. Thủ quỹ đã khai khoản chi; bấm <b>Xác nhận</b>.`)
    :S.k=='dlg'?'Bấm <b>＋ Tải lên</b> để đính biên nhận hoặc ảnh, rồi xác nhận. Thử xác nhận khi chưa có file.':'Đủ hai xác nhận: hệ thống ghi sổ quỹ và đổi số dư (bước 9).',done:S.k=='done'}},
 act:{open:S=>{S.k='dlg'},x:S=>{S.k='list'},ok:S=>{if(!S.files.length){S.e={files:'Tải lên ít nhất một file xác minh'};S.toast=['e',S.e.files];return}S.e={};S.k='done';S.toast=['','Đã xác nhận.']}}}}
SCR['8']=second(false);SCR['E5']=second(true);
// Bước 9: hoàn thành, sổ quỹ
SCR['9']={init:()=>({k:'list',tab:0,e:{}}),
 view:S=>({user:[REQ,'Người đề nghị'],page:'Bút toán Thu - Chi',main:list('Danh sách bút toán Thu - Chi',pcCols,pcRows('Hoàn thành','<button type="button" class="mk-b sm hot" data-act="v">Xem</button>'),pcFlt),
  dlg:S.k=='v'?{t:'Chi tiết bút toán',b:pcHead('Hoàn thành')+tabs(S,['Khoản mục (2)','Lịch sử xác nhận','Sổ quỹ'])+[
   ()=>dxLines(),
   ()=>tl([['',`${TQ} · Thủ quỹ`,'Xác nhận đã chi 2 khoản · Tiền mặt · ngày giao dịch 28/11/2026','28/11/2026 10:05'],['',`${REQ} · Người đề nghị`,'Xác nhận đã nhận tiền · 1 file','28/11/2026 10:30']]),
   ()=>table([['Ngày'],['Chứng từ'],['Diễn giải'],['Thu','mk-r'],['Chi','mk-r'],['Tồn','mk-r']],[['28/11/2026',PC,'Mua sắm thiết bị CNTT','',n(4500000),n(bal(SRC1)-4500000)],['28/11/2026',PC,'Dịch vụ thuê ngoài','',n(350000),n(bal(SRC1)-TOTAL)]])+'<p style="color:#666;margin:8px 0 0">Dòng sổ chỉ thêm, không sửa, không xóa. Sổ ghi theo ngày giao dịch Thủ quỹ đã nhập.</p>'][S.tab](),
   f:'<button type="button" class="mk-b" data-act="x">Đóng</button>'}:null,
  hint:'Mỗi khoản đủ hai xác nhận thì hệ thống thêm một dòng sổ quỹ. Bấm <b>Xem</b>, mở tab Lịch sử xác nhận và Sổ quỹ.',done:true}),
 act:{v:S=>{S.k='v'},x:S=>{S.k='list'}}};
// Bước 10: hoàn ứng
const TU={code:'DX2600049',title:'Tạm ứng công tác phí Hà Nội',lines:[['Vé máy bay',3000000],['Khách sạn',2000000],['Đi lại nội thành',1000000]]};
const TUSUM=6000000;
SCR['10']={init:()=>({k:'form',orig:'',act:['','',''],extra:[],ap:['','','',''],e:{}}),
 view:S=>{const tot=S.act.reduce((a,v)=>a+num(v),0)+S.extra.reduce((a,v)=>a+num(v[1]),0);const diff=tot-TUSUM;
  const diffTxt=!S.orig?'':diff>0?`<b>+${vnd(diff)}</b> → sinh phiếu chi bù cho người đề nghị`:diff<0?`<b>−${vnd(-diff)}</b> → sinh phiếu thu hoàn nộp quỹ`:'<b>0</b> → không sinh phiếu; đề xuất Hoàn thành khi duyệt xong';
  const body=`<div class="mk-g">${fld('Mã đề xuất',ro('Hệ thống tự sinh'))}${fld('Loại đề xuất',ro('Hoàn ứng'),1)}${fld('Tạm ứng gốc',sel('orig',[[TU.code,`${TU.code} · ${TU.title} · ${n(TUSUM)}`]],S.orig,'Chọn tạm ứng gốc cần hoàn'),1,S.e.orig)}</div>
   ${S.orig?`<div class="mk-sec">Khoản mục <span>– chép từ tạm ứng gốc, nhập tiền thực tế cho mọi dòng</span></div><div class="${S.e.act?'mk-err':''}">${table([['#'],['Khoản thu / chi'],['Tạm ứng','mk-r'],['Thực tế','mk-r']],
    [...TU.lines.map((l,i)=>[i+1,l[0],n(l[1]),`<input class="mk-in ${S.e.act&&!S.act[i]?'bad':''}" style="text-align:right;width:140px" data-bind="act.${i}" data-live value="${esc(S.act[i])}" inputmode="numeric" placeholder="0">`]),
     ...S.extra.map((x,j)=>[TU.lines.length+j+1,`Phát sinh: ${x[0]}`,'0',`<input class="mk-in ${S.e.extra&&!(num(x[1])>0)?'bad':''}" style="text-align:right;width:140px" data-bind="extra.${j}.1" data-live value="${esc(x[1])}" inputmode="numeric" placeholder="0">`]),
     ['','<b>Tổng</b>',`<b>${n(TUSUM)}</b>`,`<b id="mk-tot">${n(tot)}</b>`]])}${S.e.act?`<div class="mk-em">${S.e.act}</div>`:''}${S.e.extra?`<div class="mk-em">${S.e.extra}</div>`:''}</div>
    <p style="margin:8px 0"><button type="button" class="mk-up" data-act="addx">＋ Thêm dòng phát sinh</button></p>
    <div class="mk-note">Chênh lệch = tổng thực tế − tổng tạm ứng: <span id="mk-diff">${diffTxt}</span></div>`:''}${apBlock(S)}`;
  return {user:[REQ,'Người đề nghị'],page:'Quản lý đề xuất',
   main:list('Quản lý đề xuất',[['Mã đề xuất'],['Loại'],['Nội dung'],['Tổng tiền','mk-r'],['Trạng thái'],['Đang chờ']],S.k=='sent'?[Object.assign(['<b>DX2600058</b>','Hoàn ứng',`Hoàn ứng ${TU.code}`,vnd(tot),tag('Chờ duyệt'),`Trưởng BP – ${S.ap[0]}`],{cls:'new'})]:[['<b>DX2600049</b>','Tạm ứng',TU.title,vnd(TUSUM),tag('Hoàn thành'),'–']],{btn:S.k=='list'?'<button type="button" class="mk-b p hot" data-act="new">＋ Lập hoàn ứng</button>':''}),
   dlg:S.k=='form'?{t:'Tạo đề xuất hoàn ứng',b:body,f:'<button type="button" class="mk-b" data-act="x">Đóng</button><button type="button" class="mk-b p hot" data-act="send">Gửi phê duyệt</button>'}:null,
   hint:S.k=='form'?'Chọn tạm ứng gốc, nhập <b>tiền thực tế</b> từng dòng (chênh lệch tự tính), chọn người duyệt rồi Gửi. Thử gửi khi còn trống để xem lỗi.':'Hoàn ứng đi duyệt như bước 2 đến 5; Kế toán trưởng chọn một nguồn cho phần chênh lệch.',done:S.k=='sent'}},
 live:S=>{const tot=S.act.reduce((a,v)=>a+num(v),0)+S.extra.reduce((a,v)=>a+num(v[1]),0),diff=tot-TUSUM;const t=root.querySelector('#mk-tot'),d=root.querySelector('#mk-diff');
  if(t)t.textContent=n(tot);if(d)d.innerHTML=diff>0?`<b>+${vnd(diff)}</b> → sinh phiếu chi bù cho người đề nghị`:diff<0?`<b>−${vnd(-diff)}</b> → sinh phiếu thu hoàn nộp quỹ`:'<b>0</b> → không sinh phiếu; đề xuất Hoàn thành khi duyệt xong'},
 act:{x:S=>{S.k='list'},new:S=>{S.k='form'},addx:S=>{if(!S.orig){S.e={orig:'Chọn tạm ứng gốc cần hoàn'};return}S.extra.push([['Phí gửi hành lý','Taxi sân bay','Ăn uống'][S.extra.length%3],''])},
  send:S=>{const e={};if(!S.orig)e.orig='Chọn tạm ứng gốc cần hoàn';else{if(S.act.some(v=>v===''))e.act='Nhập tiền thực tế cho mọi dòng';if(S.extra.some(x=>!(num(x[1])>0)))e.extra='Dòng phát sinh thêm phải có tiền thực tế lớn hơn 0';}
   if(!S.ap.every(Boolean))e.ap=1;S.e=e;if(Object.keys(e).length){S.toast=['e',firstErr(e)||'Chưa gửi được: còn cấp chưa chọn người duyệt.'];return}
   S.k='sent';S.toast=['','Đã gửi hoàn ứng DX2600058.']}}};
// D1: lập điều chỉnh quỹ
SCR['D1']={init:()=>({k:'form',from:'',to:'',amt:'',want:'2026-12-05',why:'',files:[],e:{}}),
 view:S=>({user:[NSTC,'Nhân sự tài chính'],page:'Điều chỉnh quỹ',
  main:list('Danh sách điều chỉnh quỹ',[['Mã'],['Nguồn chuyển'],['Nguồn nhận'],['Số tiền','mk-r'],['Trạng thái']],S.k=='sent'||S.k=='draft'?[Object.assign([`<b>${DC.code}</b>`,S.from,S.to,vnd(num(S.amt)),tag(S.k=='sent'?'Chờ duyệt':'Nháp')],{cls:'new'})]:[],
   {btn:`<button type="button" class="mk-b p ${S.k=='empty'||S.k=='draft'?'hot':''}" data-act="new">＋ Tạo điều chỉnh quỹ</button>`,flt:[['Từ khóa']],seg:[['Tất cả','Chờ duyệt','Chờ điều chuyển','Hoàn thành'],0]}),
  dlg:S.k=='form'?{t:'Tạo điều chỉnh quỹ',b:dcForm(S),f:'<button type="button" class="mk-b" data-act="x">Hủy bỏ</button><button type="button" class="mk-b" data-act="draft">Lưu nháp</button><button type="button" class="mk-b p hot" data-act="send">Tạo & Gửi phê duyệt</button>'}:null,
  hint:S.k=='form'?'Chọn nguồn chuyển, nguồn nhận (không gồm nguồn vừa chọn), số tiền, lý do rồi <b>Tạo & Gửi phê duyệt</b>. Thử nhập số tiền vượt số dư nguồn chuyển.':S.k=='sent'?'Điều chỉnh ở Chờ duyệt; Kế toán trưởng Lê Thu Hà nhận thông báo.':'Bấm <b>Tạo điều chỉnh quỹ</b>.',done:S.k=='sent'}),
 act:{x:S=>{S.k='empty'},new:S=>{S.k='form'},
  draft:S=>{const f=SRC.find(s=>s[0]==S.from);S.k='draft';S.toast=f&&num(S.amt)>f[1]?['w','Đã lưu nháp. Cảnh báo: số tiền vượt số dư nguồn chuyển; khi gửi sẽ bị chặn.']:['','Đã lưu nháp.']},
  send:S=>{const e={},f=SRC.find(s=>s[0]==S.from);if(!S.from)e.from='Chọn nguồn chuyển';if(!S.to)e.to='Chọn nguồn nhận';
   if(!(num(S.amt)>0))e.amt='Nhập số tiền lớn hơn 0';else if(f&&num(S.amt)>f[1])e.amt=`Số tiền vượt số dư nguồn chuyển (Dư: ${n(f[1])}).`;if(!S.why.trim())e.why='Nhập lý do điều chuyển';
   S.e=e;if(Object.keys(e).length){S.toast=['e',firstErr(e)];return}S.k='sent';S.toast=['',`Đã gửi phê duyệt điều chỉnh ${DC.code}.`]}}};
SCR['D2']=approve({dc:1,L:0,hint:'Xem tab Nguồn tiền (số dư hai nguồn trước và sau). Bấm <b>Duyệt hồ sơ</b> rồi nhập mã 6 số.'});
SCR['D3']=approve({dc:1,L:1,hint:'CFO duyệt cấp 2. Bấm <b>Duyệt hồ sơ</b>.'});
SCR['D4']=approve({dc:1,L:2,hint:'CEO duyệt cấp cuối. Duyệt xong số dư vẫn chưa đổi; điều chỉnh chờ chuyển tiền thật.'});
SCR['E8']=approve({dc:1,L:1,focus:'ret',after:'req',hint:'Nhập ý kiến ở tab Quyết định của bạn rồi bấm <b>Yêu cầu chỉnh sửa</b>.'});
SCR['E9']=approve({dc:1,L:1,focus:'rej',hint:'Nhập lý do ở tab Quyết định của bạn rồi bấm <b>Từ chối</b>.'});
// D5 và E7: Kế toán thanh toán
function transfer(cancel){return{init:()=>({k:'list',d:TODAY,why:'',cwhy:'',files:[],e:{}}),
 view:S=>{const st=S.k=='done'?(cancel?'Đã hủy':'Hoàn thành'):'Chờ điều chuyển';
  const rows=[Object.assign([`<b>${DC.code}</b>`,DC.from,DC.to,vnd(DC.amt),tag(st),S.k=='done'?'':`<button type="button" class="mk-b sm ${!cancel&&S.k=='list'?'hot':''}" data-act="open">Xác nhận đã điều chuyển</button> <button type="button" class="mk-b sm d ${cancel&&S.k=='list'?'hot':''}" data-act="cancel">Hủy</button>`],{cls:'new'})];
  const body=dcHead('Chờ điều chuyển','Kế toán thanh toán')+`<div class="mk-sec">Lịch sử phê duyệt</div>`+tl([['',`${NSTC} · Nhân sự tài chính`,'Gửi yêu cầu','28/11/2026 09:42'],...DLV.map((l,i)=>['',`${l[1]} · ${l[0]}`,'Đã duyệt',`28/11/2026 09:${44+i}`])])
   +`<div class="mk-sec">Số dư</div>`+table([['Nguồn tiền'],['Hiện tại','mk-r'],['Sau điều chuyển','mk-r']],[[DC.from,n(bal(DC.from)),n(bal(DC.from)-DC.amt)],[DC.to,n(bal(DC.to)),n(bal(DC.to)+DC.amt)]])
   +`<div class="mk-sec">Nhập kết quả điều chuyển</div>${fld('Ngày điều chuyển thực tế',inp('d',S.d,'type="date"'),1,S.e.d)}
   ${S.d!=DC.want?fld(`Lý do lệch so với ngày mong muốn (${dmy(DC.want)})`,ta('why',S.why),1,S.e.why):''}${fld('File xác minh (1 – 20 file)',files(S),1,S.e.files)}`;
  return {user:[KTTT,'Kế toán thanh toán'],page:'Điều chỉnh quỹ',
   main:list('Danh sách điều chỉnh quỹ',[['Mã'],['Nguồn chuyển'],['Nguồn nhận'],['Số tiền','mk-r'],['Trạng thái'],['Thao tác']],rows,{flt:[['Từ khóa']],seg:[['Tất cả','Chờ duyệt','Chờ điều chuyển','Hoàn thành'],2],
    res:S.k=='done'?(cancel?res('Điều chỉnh <b>Đã hủy</b>. Sổ quỹ không đổi; người tạo và những người đã duyệt nhận thông báo "Đã bị hủy".',1):res(`<b>Hoàn thành</b>. Sổ quỹ ghi 2 dòng: ${DC.from} −${n(DC.amt)}, ${DC.to} +${n(DC.amt)}. Tổng quỹ không đổi.`)):''}),
   dlg:S.k=='dlg'?{t:'Xác nhận đã điều chuyển',b:body,f:'<button type="button" class="mk-b" data-act="x">Hủy</button><button type="button" class="mk-b p hot" data-act="ok">Xác nhận đã điều chuyển</button>'}
    :S.k=='cancel'?{t:'Hủy điều chỉnh quỹ',s:1,b:fld('Lý do hủy',ta('cwhy',S.cwhy,'Ví dụ: ngân hàng từ chối lệnh chuyển'),1,S.e.cwhy),f:'<button type="button" class="mk-b" data-act="x">Không</button><button type="button" class="mk-b d hot" data-act="cancelok">Hủy điều chỉnh</button>'}:null,
   hint:S.k=='list'?(cancel?'Điều chỉnh đã duyệt nhưng không chuyển được tiền: bấm <b>Hủy</b> để không treo chứng từ.':'Đăng nhập là <b>Kế toán thanh toán</b> (chỉ trên web). Chuyển tiền thật xong thì bấm <b>Xác nhận đã điều chuyển</b>.')
    :S.k=='dlg'?'Ngày mặc định hôm nay khác ngày mong muốn 05/12/2026 nên phải nhập lý do lệch. Đính file rồi xác nhận.':S.k=='cancel'?'Nhập lý do rồi bấm <b>Hủy điều chỉnh</b>.':'',done:S.k=='done'}},
 act:{open:S=>{S.k='dlg'},cancel:S=>{S.k='cancel'},x:S=>{S.k='list'},
  ok:S=>{const e={};if(!S.d)e.d='Nhập ngày điều chuyển.';else if(S.d>TODAY)e.d='Ngày điều chuyển không được sau hôm nay.';else if(S.d<'2026-11-01')e.d='Ngày điều chuyển thuộc kỳ đã khóa.';
   if(S.d&&S.d!=DC.want&&!S.why.trim())e.why='Nhập lý do lệch so với ngày mong muốn.';if(!S.files.length)e.files='Tải lên ít nhất một file xác minh';
   S.e=e;if(Object.keys(e).length){S.toast=['e',firstErr(e)];return}S.k='done';S.toast=['','Đã xác nhận điều chuyển.']},
  cancelok:S=>{if(!S.cwhy.trim()){S.e={cwhy:'Nhập lý do hủy.'};return}S.e={};S.k='done';S.toast=['w','Đã hủy điều chỉnh.']}}}}
SCR['D5']=transfer(false);SCR['E7']=transfer(true);
SCR['D6']={init:()=>({k:'list',e:{}}),
 view:S=>({user:[KTTT,'Kế toán thanh toán'],page:'Sổ quỹ tiền mặt',
  main:`<div class="mk-list"><div class="mk-lh"><h4>Sổ quỹ tiền mặt · tháng 11/2026</h4></div>${table([['Ngày'],['Chứng từ'],['Nguồn tiền'],['Diễn giải'],['Thu','mk-r'],['Chi','mk-r'],['Tồn','mk-r']],
   [Object.assign(['28/11/2026',DC.code,DC.from,'Điều chuyển sang '+DC.to,'',n(DC.amt),n(bal(DC.from)-DC.amt)],{cls:'new'}),Object.assign(['28/11/2026',DC.code,DC.to,'Nhận điều chuyển từ '+DC.from,n(DC.amt),'',n(bal(DC.to)+DC.amt)],{cls:'new'})])}
   <div class="mk-note" style="margin-top:12px">Hai dòng cùng chứng từ ${DC.code}: nguồn đi giảm, nguồn nhận tăng đúng ${vnd(DC.amt)}. Điều chỉnh quỹ không tính vào Tổng thu, Tổng chi của báo cáo.</div></div>`,
  hint:'Hệ thống tự ghi hai dòng sổ quỹ khi Kế toán thanh toán xác nhận. Tổng quỹ không đổi.',done:true}),act:{}};

/* ---------- vẽ và sự kiện ---------- */
let S,SC,cur,onNext;
function draw(){const v=SC.view(S);const d=v.dlg;
 root.innerHTML=`<div class="mk-win"><div class="mk-top"><span class="mk-logo"><i></i>O-Bee</span><span>Tổng quan</span><span>Time Set</span><span class="on">Quỹ tiền mặt ▾</span><span>Hồ sơ nhân sự</span><span>Masterdata</span><i class="mk-sp"></i><span class="mk-user">${v.user[0]} · ${v.user[1]}<b>${v.user[0].split(' ').pop()[0]}</b></span></div>
 <div class="mk-tabs"><span>Tổng quan</span><span class="on">${v.page}</span></div><div class="mk-main">${v.main}</div>
 ${d?`<div class="mk-ov"><div class="mk-dlg ${d.s?'s':''}"><div class="mk-dh">${d.t}<button type="button" data-act="x" aria-label="Đóng">×</button></div><div class="mk-db">${d.b}</div><div class="mk-df">${d.f}</div></div></div>`:''}
 ${S.otp?otpDlg(S):''}${S.toast?`<div class="mk-toast ${S.toast[0]}" role="status">${S.toast[1]}</div>`:''}</div>
 <div class="mk-guide"><span class="mk-step">Mockup bước ${cur}</span><p>${v.hint||''}</p><button type="button" data-act="reset">Làm lại</button>${v.done&&onNext?'<button type="button" class="pri" data-act="next">Sang bước tiếp ›</button>':''}<button type="button" data-act="close">Đóng mockup</button></div>`;
 if(S.otp)root.querySelector('.mk-otp')?.focus();}
const get=p=>p.split('.').reduce((o,k)=>o?.[k],S);
const set=(p,v)=>{const ks=p.split('.'),l=ks.pop();ks.reduce((o,k)=>o[k],S)[l]=v};
let fi=0;
root.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act,v=a.dataset.v;
 if(k=='close')return close();if(k=='reset')return open(cur,onNext);if(k=='next'){const f=onNext;close();return f()}
 S.toast=null;
 if(k=='tab')S.tab=+v;
 else if(k=='up')S[v].push(FILES[fi++%FILES.length]);
 else if(k=='otpno'){S.otp=0;S.code='';S.e={}}
 else if(k=='otpok'){if(!/^\d{6}$/.test(S.code||'')){S.e={otp:1}}else{const d=S.otp;S.otp=0;S.code='';S.e={};SC.act.fin(S,d)}}
 else if(SC.act[k])SC.act[k](S,v,a);
 else if(k=='x')S.k='list';
 draw()});
root.addEventListener('input',e=>{const b=e.target.dataset.bind;if(!b)return;
 if(e.target.type=='radio'){set(b,e.target.value);return}
 set(b,e.target.type=='checkbox'?e.target.checked:e.target.value);if('live' in e.target.dataset&&SC.live)SC.live(S)});
root.addEventListener('change',e=>{const t=e.target;if(!t.dataset.bind)return;
 if(t.tagName=='SELECT'||t.type=='checkbox'||t.type=='radio'||t.type=='date'){set(t.dataset.bind,t.type=='checkbox'?t.checked:t.value);draw()}});
root.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.classList.contains('mk-otp')){e.preventDefault();root.querySelector('[data-act=otpok]').click()}});
addEventListener('keydown',e=>{if(root.classList.contains('open')&&e.key=='Escape'){e.stopImmediatePropagation();if(S.otp){S.otp=0;draw()}else close()}},true);
function open(id,next){SC=SCR[id];if(!SC)return;cur=id;onNext=next;S={toast:null,otp:0,code:'',tab:0,...SC.init()};fi=0;draw();root.classList.add('open');root.querySelector('.mk-b.hot,.mk-in')?.focus({preventScroll:true})}
function close(){root.classList.remove('open');root.innerHTML=''}
return {has:id=>!!SCR[id],open,close,isOpen:()=>root.classList.contains('open')};
})();
