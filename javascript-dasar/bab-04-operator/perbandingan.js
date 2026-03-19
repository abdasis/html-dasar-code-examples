// perbandingan.js
console.log(5 > 3);    // true
console.log(5 < 3);    // false
console.log(5 >= 5);   // true
console.log(5 <= 4);   // false

// strict equality vs loose equality
console.log(5 === 5);      // true
console.log(5 === "5");    // false -- tipe berbeda

console.log(5 == 5);       // true
console.log(5 == "5");     // true -- "5" dikonversi ke 5

// gotcha loose equality
console.log("" == 0);           // true
console.log(false == 0);        // true
console.log(null == undefined);  // true
console.log(null == 0);         // false
