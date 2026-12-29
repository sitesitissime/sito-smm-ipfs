(() => {
  const link = document.querySelector("a");
  try {
    const url = new URL(window.QR_DESTINATION);
    if (url.protocol === "https:" && !url.username && !url.password &&
        !(url.origin === location.origin && url.pathname === location.pathname)) {
      link.href = url.href;
    }
  } catch { /* Il link di riserva punta alla home. */ }
  location.replace(link.href);
})();
