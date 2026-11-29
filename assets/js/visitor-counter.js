(function () {
  "use strict";
  var root = document.getElementById("visitor-counter");
  if (!root) return;
  var status = document.getElementById("visitor-counter-status");
  var container = document.getElementById("busuanzi_container_site_uv");
  var value = document.getElementById("busuanzi_value_site_uv");
  if (window.location.hostname !== root.getAttribute("data-hostname")) {
    status.textContent = "访客统计上线后显示";
    return;
  }
  var timer;
  function showCount() {
    if (!/^\d+$/.test(value.textContent.trim())) return false;
    status.style.display = "none";
    container.style.display = "block";
    clearTimeout(timer);
    observer.disconnect();
    return true;
  }
  function unavailable() {
    if (showCount()) return;
    status.textContent = "访客统计暂不可用";
    container.style.display = "none";
  }
  var observer = new MutationObserver(showCount);
  observer.observe(value, { childList: true, characterData: true, subtree: true });
  var script = document.createElement("script");
  script.src = "https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js";
  script.async = true;
  script.onerror = unavailable;
  timer = setTimeout(unavailable, 15000);
  document.body.appendChild(script);
}());
