/* ===== 页码系统 =====
 * 每个有意义的页面固定一个编号，像书页。
 * 用法：在页面里调用 setPage(3) 即可。
 */
(function(){
  var el = null;

  function ensure(){
    if (el) return el;
    el = document.createElement('div');
    el.id = 'pageNum';
    el.style.cssText =
      'position:fixed;right:26px;bottom:22px;z-index:900;' +
      'font-family:Georgia,"Times New Roman",serif;font-size:15px;' +
      'letter-spacing:2px;color:rgba(150,130,105,.55);' +
      'pointer-events:none;user-select:none;transition:color .3s;';
    document.body.appendChild(el);
    return el;
  }

  window.setPage = function(n, dark){
    var e = ensure();
    var s = (n < 10 ? '0' + n : '' + n);
    e.textContent = s;
    if (dark) {
      e.style.color = 'rgba(150,40,40,.55)';
    } else {
      e.style.color = 'rgba(150,130,105,.55)';
    }
  };

  // 深坛专用：更暗的场景
  window.setPageDark = function(n){
    var e = ensure();
    var s = (n < 10 ? '0' + n : '' + n);
    e.textContent = s;
    e.style.color = 'rgba(160,50,50,.5)';
  };
})();