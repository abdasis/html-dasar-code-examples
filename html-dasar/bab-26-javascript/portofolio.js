// portofolio.js — script eksternal halaman portofolio (dimuat dengan defer)

// 1. Mengubah teks elemen (innerHTML)
document.getElementById("judul-halaman").innerHTML = "Portofolio <em>Abd. Asis</em>";

// 2. Mengubah gaya elemen
var statusEl = document.getElementById("status-ketersediaan");
statusEl.textContent = "Tersedia untuk proyek baru";
statusEl.className = "status-ketersediaan status-tersedia";

// 3. Mengubah atribut elemen
document.getElementById("foto-profil").src = "img/foto-abdasis.jpg";

// 4. Toggle detail kartu proyek (dari bab 24, sekarang di file terpisah)
function buatToggle(idTombol, idKartu) {
  var tombol = document.getElementById(idTombol);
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

buatToggle("tombol-detail-portofolio", "kartu-portofolio");
buatToggle("tombol-detail-dashboard", "kartu-dashboard");
buatToggle("tombol-detail-elearning", "kartu-elearning");

// 5. Tombol kembali ke atas (dari bab 24, sekarang di file terpisah)
document.getElementById("kembali-ke-atas").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
