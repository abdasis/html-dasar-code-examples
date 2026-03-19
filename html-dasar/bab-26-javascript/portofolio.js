// portofolio.js — script utama halaman portofolio Abd. Asis

// 1. Mengubah teks elemen
document.getElementById('judul-halaman').textContent = 'Abd. Asis';

// 2. Mengubah gaya elemen
var statusEl = document.getElementById('status-ketersediaan');
statusEl.textContent = 'Tersedia untuk proyek baru';
statusEl.className = 'status-ketersediaan status-tersedia';

// 3. Mengubah atribut elemen
document.getElementById('foto-profil').src = 'img/foto-abdasis.jpg';

// 4. Mengisi konten secara dinamis
var daftarProyek = [
  {
    judul: 'Sistem Manajemen Tugas',
    deskripsi: 'Aplikasi web untuk mengelola tugas harian dengan fitur drag-and-drop dan pengingat otomatis.',
    url: 'https://github.com/abdasis/task-app'
  },
  {
    judul: 'Katalog Buku Digital',
    deskripsi: 'Platform pencarian dan ulasan buku digital dengan integrasi API Open Library.',
    url: 'https://github.com/abdasis/katalog-buku'
  },
  {
    judul: 'Kalkulator Anggaran',
    deskripsi: 'Alat bantu perencanaan keuangan pribadi dengan fitur ekspor ke CSV.',
    url: 'https://github.com/abdasis/kalkulator-anggaran'
  }
];

var kontainerProyek = document.getElementById('daftar-proyek');
kontainerProyek.innerHTML = '';

daftarProyek.forEach(function (proyek) {
  var kartu = document.createElement('div');
  kartu.className = 'kartu-proyek';
  kartu.innerHTML =
    '<h3>' + proyek.judul + '</h3>' +
    '<p>' + proyek.deskripsi + '</p>' +
    '<a href="' + proyek.url + '" target="_blank" rel="noopener noreferrer">Lihat di GitHub</a>';
  kontainerProyek.appendChild(kartu);
});

// 5. Perbarui tahun secara otomatis
document.getElementById('tahun-sekarang').textContent = new Date().getFullYear();
