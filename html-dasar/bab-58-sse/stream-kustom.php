<?php
header("Content-Type: text/event-stream");
header("Cache-Control: no-cache");

$saham = ["BBCA", "TLKM", "BMRI", "UNVR"];
$waktuMulai = time();

while (true) {
    $tipe = rand(0, 2);

    if ($tipe === 0) {
        echo "event: notifikasi\n";
        echo "data: Laporan harian sudah tersedia\n\n";
    } elseif ($tipe === 1) {
        $s = $saham[array_rand($saham)];
        $h = rand(1000, 15000);
        echo "event: harga\n";
        echo "data: {\"saham\": \"$s\", \"harga\": $h}\n\n";
    } else {
        echo "data: Update sistem pada " . date("H:i:s") . "\n\n";
    }

    ob_flush();
    flush();

    if (time() - $waktuMulai > 60) break;
    sleep(3);
}
?>
