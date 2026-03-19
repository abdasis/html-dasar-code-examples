// deteksi-tema.js — deteksi preferensi tema pengguna sebelum halaman dirender
// Script ini sengaja TIDAK menggunakan defer agar berjalan segera

(function () {
  var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    document.documentElement.setAttribute("data-tema", "gelap");
  }
})();
