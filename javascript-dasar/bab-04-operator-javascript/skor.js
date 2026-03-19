// skor.js — papan skor dengan percabangan (Bab 4)

let skorSaatIni = 0;
const namaPemain = "Budi";

// --- if/else: cek milestone skor ---

function tambahSkor(poin) {
  skorSaatIni = skorSaatIni + poin;

  if (skorSaatIni >= 100) {
    console.log(`Selamat ${namaPemain}! Kamu mencapai 100 poin!`);
  }
}

function cekStatusPermainan(nyawa) {
  if (nyawa > 0) {
    console.log("Permainan berlanjut...");
  } else {
    console.log("Game over!");
  }
}

// --- else if: sistem level ---

function tentukanLevel(skor) {
  if (skor >= 500) {
    return "Legenda";
  } else if (skor >= 300) {
    return "Master";
  } else if (skor >= 150) {
    return "Veteran";
  } else if (skor >= 50) {
    return "Pemula";
  } else {
    return "Pendatang Baru";
  }
}

function tampilkanInfo() {
  const level = tentukanLevel(skorSaatIni);
  console.log(`${namaPemain} | Skor: ${skorSaatIni} | Level: ${level}`);
}

// --- switch: pesan hari ---

function pesanHari(namaHari) {
  switch (namaHari) {
    case "Senin":
      return "Awal pekan, semangat!";
    case "Jumat":
      return "Hampir akhir pekan!";
    case "Sabtu":
    case "Minggu":
      return "Selamat menikmati akhir pekan.";
    default:
      return "Hari biasa, tetap produktif.";
  }
}

// --- Operator ternary ---

function statusPemain(nyawa) {
  return nyawa > 0 ? "masih bermain" : "sudah kalah";
}

// --- Jalankan semua ---

tambahSkor(60);
tambahSkor(50);
tampilkanInfo();
cekStatusPermainan(2);

console.log(pesanHari("Jumat"));
console.log(`Budi ${statusPemain(3)}`);
