self.addEventListener("message", function(e) {
  var target = e.data;
  var jumlah = 0;
  var angka = 2;

  while (jumlah < target) {
    var prima = true;
    for (var i = 2; i <= Math.sqrt(angka); i++) {
      if (angka % i === 0) {
        prima = false;
        break;
      }
    }
    if (prima) jumlah++;
    if (jumlah < target) angka++;
  }

  self.postMessage(angka);
});
