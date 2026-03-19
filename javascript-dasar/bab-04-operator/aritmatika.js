// aritmatika.js
console.log(10 + 4);   // 14
console.log(10 - 4);   // 6
console.log(10 * 4);   // 40
console.log(10 / 4);   // 2.5
console.log(10 % 4);   // 2  -- sisa bagi
console.log(10 ** 4);  // 10000 -- perpangkatan: 10 pangkat 4

let angka = 17;
console.log(angka % 2 === 0 ? "genap" : "ganjil"); // "ganjil"
console.log(16 % 2 === 0 ? "genap" : "ganjil");    // "genap"

// prefix vs postfix increment
let a = 5;
let b = a++;  // b mendapat nilai SEBELUM increment
console.log(a, b); // 6, 5

let c = 5;
let d = ++c;  // d mendapat nilai SESUDAH increment
console.log(c, d); // 6, 6
