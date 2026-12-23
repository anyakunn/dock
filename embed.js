/*!
 * Claude Code Web – embed.
 *   <script src="https://YOUR-HOST/embed.js" data-api="https://YOUR-HOST"></script>
 * Adds a floating ◆ button that opens the terminal in an iframe on ANY site.
 * Drive it from the host page:  window.claudeCodeWeb.run("goto example.com")
 */
(function () {
  var s = document.currentScript;
  var base = new URL(s.src).origin;
  var api = s.getAttribute("data-api") || base;
  var ui = (s.getAttribute("data-ui") || base) + "/terminal.html?api=" + encodeURIComponent(api);

  var box = document.createElement("div");
  box.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:2147483647;font:14px system-ui,sans-serif";
  var btn = document.createElement("button");
  btn.textContent = "◆";
  btn.title = "Claude Code terminal";
  btn.style.cssText = "width:48px;height:48px;border-radius:50%;border:0;background:#d97757;color:#fff;font-size:22px;cursor:pointer;box-shadow:0 6px 24px #0007";
  var frame = document.createElement("iframe");
  frame.style.cssText = "display:none;position:absolute;right:0;bottom:60px;width:min(960px,94vw);height:min(640px,80vh);border:1px solid #1e252e;border-radius:12px;background:#0b0d10;box-shadow:0 12px 48px #000a";
  frame.allow = "clipboard-write";

  btn.onclick = function () {
    if (!frame.src) frame.src = ui;
    frame.style.display = frame.style.display === "none" ? "block" : "none";
  };
  box.appendChild(frame);
  box.appendChild(btn);
  document.body.appendChild(box);

  window.claudeCodeWeb = {
    open: function () { if (!frame.src) frame.src = ui; frame.style.display = "block"; },
    run: function (command) {
      this.open();
      var send = function () { frame.contentWindow.postMessage({ cc: "run", command: command }, "*"); };
      frame.addEventListener("load", send, { once: true });
      setTimeout(send, 600);
    },
  };
})();
