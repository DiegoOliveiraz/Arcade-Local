// Registra o Service Worker. Só funciona em http(s) ou localhost (não em file://).
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  // Quando uma versão nova assume o controle, recarrega uma vez para não misturar
  // arquivos antigos e novos (ex.: index novo com app.js velho do cache).
  let recarregou = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (recarregou) return; recarregou = true; location.reload();
  });
  window.addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").then(r => r.update()).catch(e => console.warn("Service Worker não registrado:", e)));
}
