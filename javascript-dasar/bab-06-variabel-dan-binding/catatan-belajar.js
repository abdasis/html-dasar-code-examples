// catatan-belajar.js
// Contoh kode dari BAB 6: Variabel dan Binding
// Ebook JavaScript Dasar -- Abd. Asis

// --- Deklarasi dengan let ---
let namaMataKuliah = "Kalkulus";
let nilaiUjian = 85;

console.log(namaMataKuliah); // "Kalkulus"
console.log(nilaiUjian);    // 85

// Binding bisa diubah
nilaiUjian = 92;
console.log(nilaiUjian); // 92

// --- Konstanta dengan const ---
const NAMA_APLIKASI = "TrackBelajar";
const VERSI = "1.0.0";

console.log(NAMA_APLIKASI); // "TrackBelajar"
console.log(VERSI);         // "1.0.0"

// const dengan array -- isi bisa dimodifikasi, binding tidak bisa diubah
const daftarMataKuliah = ["Kalkulus", "Fisika", "Kimia"];
daftarMataKuliah.push("Biologi"); // valid
console.log(daftarMataKuliah);
// ["Kalkulus", "Fisika", "Kimia", "Biologi"]

// Contoh ini akan error jika dijalankan:
// daftarMataKuliah = ["Sastra"]; // TypeError

// --- Block scope dengan let ---
let semester = "Ganjil";

{
  let nilaiIP = 3.75;
  console.log(semester); // "Ganjil"
  console.log(nilaiIP);  // 3.75
}

console.log(semester); // "Ganjil"
// console.log(nilaiIP); // ReferenceError jika diaktifkan

// --- Binding tanpa nilai awal ---
let statusKelulusan;
console.log(statusKelulusan); // undefined

statusKelulusan = "Lulus";
console.log(statusKelulusan); // "Lulus"
