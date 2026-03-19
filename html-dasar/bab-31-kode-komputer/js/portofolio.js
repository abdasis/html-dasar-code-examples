// portofolio.js — script utama halaman portofolio
// Menggunakan defer: dieksekusi setelah seluruh HTML selesai diparse

// 1. Mengubah gaya elemen status — bab 26
var statusEl = document.getElementById("status-ketersediaan");
statusEl.textContent = "Tersedia untuk proyek baru";
statusEl.className = "status-ketersediaan status-tersedia";

// 2. Mengubah atribut elemen — bab 26
document.getElementById("foto-profil").src = "gambar/foto-profil.jpg";

// 3. Toggle detail kartu proyek — bab 24
function buatToggle(idTombol, idKartu) {
  var tombol = document.getElementById(idTombol);
  if (!tombol) return;
  var detail = document.querySelector("#" + idKartu + " .detail");
  var ringkasan = document.querySelector("#" + idKartu + " .teks-singkat");

  tombol.addEventListener("click", function() {
    if (detail.style.display === "none") {
      detail.style.display = "block";
      ringkasan.style.display = "none";
      tombol.textContent = "Sembunyikan";
    } else {
      detail.style.display = "none";
      ringkasan.style.display = "block";
      tombol.textContent = "Lihat Selengkapnya";
    }
  });
}

buatToggle("tombol-detail-elearning", "kartu-elearning");
buatToggle("tombol-detail-dashboard", "kartu-dashboard");
buatToggle("tombol-detail-portofolio", "kartu-portofolio");
