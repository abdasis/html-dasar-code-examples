// ternary.js
let nilai = 75;
let status = nilai >= 60 ? "Lulus" : "Tidak Lulus";
console.log(status); // "Lulus"

let stok = 0;
let pesan = stok > 0 ? `Tersedia (${stok} unit)` : "Habis";
console.log(pesan); // "Habis"

// assignment operator
let angka = 100;
angka += 10;
angka -= 5;
angka *= 2;
angka /= 3;
angka **= 2;
angka %= 100;
console.log(angka); // 0
