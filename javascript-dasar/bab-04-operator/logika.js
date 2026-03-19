// logika.js
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false || true);  // true
console.log(false || false); // false
console.log(!true);          // false

// short-circuit evaluation
console.log(0 && "halo");       // 0
console.log("ada" && "halo");   // "halo"
console.log(0 || "default");    // "default"
console.log("ada" || "default"); // "ada"

// guard clause dengan &&
let pengguna = { nama: "Budi" };
pengguna && console.log(pengguna.nama); // "Budi"

// nilai default dengan ||
let namaPengguna = "";
let tampilan = namaPengguna || "Tamu";
console.log(tampilan); // "Tamu"

// nullish coalescing vs OR
let skor = 0;
console.log(skor || 10);  // 10
console.log(skor ?? 10);  // 0

let nama = "";
console.log(nama || "Anonim");  // "Anonim"
console.log(nama ?? "Anonim");  // ""
