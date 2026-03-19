self.addEventListener("message", function(e) {
  // Sengaja membuat error untuk demonstrasi
  var hasil = variabelTidakAda * 10;
  self.postMessage(hasil);
});
