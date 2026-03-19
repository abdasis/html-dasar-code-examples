self.addEventListener("message", function(e) {
  var data = e.data;

  if (typeof data === "string") {
    self.postMessage("Menerima teks: " + data);
  } else if (typeof data === "object" && data.aksi === "proses") {
    var total = 0;
    for (var i = 0; i < data.nilai.length; i++) {
      total += data.nilai[i];
    }
    self.postMessage({ hasil: total, item: data.nilai.length });
  }
});
