// skor.js
var skorSaatIni = 0;

function tambahSkor() {
  skorSaatIni = skorSaatIni + 10;
  document.getElementById("angka-skor").innerHTML = skorSaatIni;
}

function resetSkor() {
  skorSaatIni = 0;
  document.getElementById("angka-skor").innerHTML = skorSaatIni;
}
