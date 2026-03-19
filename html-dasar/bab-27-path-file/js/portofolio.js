// portofolio.js — script utama halaman portofolio
// Diakses via path relatif: js/portofolio.js

// Perbarui tahun di footer secara otomatis
var elTahun = document.getElementById('tahun-footer');
if (elTahun) {
  elTahun.textContent = new Date().getFullYear();
}
