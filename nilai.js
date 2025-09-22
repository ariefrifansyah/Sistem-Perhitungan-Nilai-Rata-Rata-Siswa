const readline = require('readline-sync');

const namaMahasiswa = readline.question("Masukkan nama Mahasiswa: ");
const nilaiMatematika = parseFloat(readline.question("Masukkan nilai Matematika: "));
const nilaiBahasaInggris = parseFloat(readline.question("Masukkan nilai Bahasa Inggris: "));
const nilaiPemrogramanBerbasisPlatform = parseFloat(readline.question("Masukkan nilai Pemrograman Berbasis Platform: "));

function hitungNilaiDanStatus(nama, mtk, bing, pbp) {
  if (isNaN(mtk) || isNaN(bing) || isNaN(pbp)) {
    return "Error: Masukkan nilai yang valid (angka).";
  }

  const rataRata = (mtk + bing + pbp) / 3;

  // Tentukan status kelulusan
  let status = (rataRata >= 80) ? "Lulus" : "Tidak Lulus";

  // Tentukan predikat
  let predikat;
  if (rataRata >= 90) {
    predikat = "Sangat Baik";
  } else if (rataRata >= 80) {
    predikat = "Baik";
  } else if (rataRata >= 70) {
    predikat = "Cukup";
  } else {
    predikat = "Kurang";
  }

  // Cari nilai tertinggi dan terendah
  const nilaiMapel = {
    "Matematika": mtk,
    "Bahasa Inggris": bing,
    "Pemrograman Berbasis Platform": pbp
  };

  let mapelTertinggi = Object.keys(nilaiMapel).reduce((a, b) => nilaiMapel[a] > nilaiMapel[b] ? a : b);
  let mapelTerendah = Object.keys(nilaiMapel).reduce((a, b) => nilaiMapel[a] < nilaiMapel[b] ? a : b);

  return `
========== HASIL PERHITUNGAN ==========
Nama Mahasiswa   : ${nama}
Nilai Matematika : ${mtk}
Nilai B. Inggris : ${bing}
Nilai PBP        : ${pbp}

Nilai Rata-Rata  : ${rataRata.toFixed(2)}
Status           : ${status}
Predikat         : ${predikat}

Nilai Tertinggi  : ${mapelTertinggi} (${nilaiMapel[mapelTertinggi]})
Nilai Terendah   : ${mapelTerendah} (${nilaiMapel[mapelTerendah]})
=======================================
`;
}

const hasil = hitungNilaiDanStatus(
  namaMahasiswa,
  nilaiMatematika,
  nilaiBahasaInggris,
  nilaiPemrogramanBerbasisPlatform
);

console.log(hasil);