/* Backend giả cho bản demo Quỹ tiền mặt: phát lại các phản hồi API đã ghi trên web thật.
 * Nạp đồng bộ trong <head>, trước mã ứng dụng. Mở theo bước: index.html?tl=dx-main&step=3 */
(function () {
  var KEY = 'qtm-demo';
  var qs = new URLSearchParams(location.search);
  var st = JSON.parse(sessionStorage.getItem(KEY) || 'null');
  if (qs.get('tl')) {
    st = { tl: qs.get('tl'), step: qs.get('step') || '', jump: true };
    sessionStorage.setItem(KEY, JSON.stringify(st));
    var clean = location.pathname + location.hash;
    history.replaceState(null, '', clean);
  }
  if (!st) { st = { tl: 'dx-main', step: '1', jump: true }; sessionStorage.setItem(KEY, JSON.stringify(st)); }
  window.__QTM = st;
  document.write('<script src="demo-rec/' + st.tl + '.js"><\/script><script src="demo-api-run.js"><\/script>');
})();
