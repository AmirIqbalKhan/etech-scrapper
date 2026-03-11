(() => {
  function qs(sel) {
    return document.querySelector(sel);
  }

  function setButtonState(btn, label) {
    if (!btn) return;
    btn.textContent = label;
  }

  const btn = qs("#btnCopySitemaps");
  const code = qs("#sitemapExample");

  if (btn && code) {
    btn.addEventListener("click", async () => {
      const text = (code.textContent || "").trim();
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
        setButtonState(btn, "Copied");
        setTimeout(() => setButtonState(btn, "Copy"), 900);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "true");
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setButtonState(btn, "Copied");
        setTimeout(() => setButtonState(btn, "Copy"), 900);
      }
    });
  }
})();
