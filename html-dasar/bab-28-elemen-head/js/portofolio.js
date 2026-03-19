// portofolio.js — script utama halaman portofolio Budi Santoso
// Menggunakan defer: dieksekusi setelah seluruh HTML selesai diparse

var daftarProyek = [
  {
    judul: 'Sistem Manajemen Tugas',
    deskripsi: 'Aplikasi web untuk mengelola tugas harian dengan localStorage.',
    url: 'https://github.com/budisantoso/task-app'
  },
  {
    judul: 'Dashboard Cuaca',
    deskripsi: 'Dashboard cuaca real-time menggunakan Fetch API.',
    url: 'https://github.com/budisantoso/weather-dashboard'
  },
  {
    judul: 'Kalkulator Anggaran',
    deskripsi: 'Alat bantu perencanaan keuangan pribadi dengan ekspor CSV.',
    url: 'https://github.com/budisantoso/budget-calc'
  }
];

var kontainer = document.getElementById('daftar-proyek');
if (kontainer) {
  kontainer.innerHTML = '';
  daftarProyek.forEach(function (proyek) {
    var kartu = document.createElement('div');
    kartu.className = 'kartu-proyek';
    kartu.innerHTML =
      '<h3>' + proyek.judul + '</h3>' +
      '<p>' + proyek.deskripsi + '</p>' +
      '<a href="' + proyek.url + '" target="_blank">Lihat di GitHub</a>';
    kontainer.appendChild(kartu);
  });
}
