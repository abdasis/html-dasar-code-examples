<?php
header("Content-Type: text/event-stream");
header("Cache-Control: no-cache");
header("Connection: keep-alive");

$waktuMulai = time();

while (true) {
    $waktu = date("H:i:s");
    echo "data: Server time: $waktu\n\n";
    ob_flush();
    flush();

    // Berhenti setelah 30 detik
    if (time() - $waktuMulai > 30) {
        break;
    }

    sleep(2);
}
?>
