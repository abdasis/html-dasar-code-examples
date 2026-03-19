// portofolio.js — script utama halaman portofolio
// Path dari portofolio.html: portofolio.js (folder yang sama)

// 1. Mengubah teks elemen — bab 26
document.getElementById("judul-halaman").innerHTML = "Portofolio <em>Abd. Asis</em>";

// 2. Mengubah gaya elemen — bab 26
var statusEl = document.getElementById("status-ketersediaan");
statusEl.textContent = "Tersedia untuk proyek baru";
statusEl.className = "status-ketersediaan status-tersedia";

// 3. Mengubah atribut elemen — bab 26
// Path gambar relatif terhadap HTML, bukan terhadap file JS ini
document.getElementById("foto-profil").src = "gambar/foto-profil.jpg";

// 4. Toggle detail kartu proyek — bab 24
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

buatToggle("tombol-detail-portofolio", "kartu-portofolio");
buatToggle("tombol-detail-dashboard", "kartu-dashboard");
buatToggle("tombol-detail-elearning", "kartu-elearning");

// 5. Tombol kembali ke atas — bab 24
document.getElementById("kembali-ke-atas").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
