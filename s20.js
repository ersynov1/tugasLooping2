let batas = 8; // Ganti dengan prompt() jika ingin input dari browser

// Bagian 1: Mencetak baris header (* 1 2 ... 8)
let header = "*\t";
for (let kolom = 1; kolom <= batas; kolom++) {
    header += kolom + "\t";
}
console.log(header);

// Bagian 2: Mencetak isi tabel perkalian
for (let baris = 1; baris <= batas; baris++) {
    let cetakBaris = baris + "\t"; // Angka penanda di paling kiri
    
    for (let kolom = 1; kolom <= batas; kolom++) {
        let hasil = baris * kolom;
        cetakBaris += hasil + "\t";
    }
    
    console.log(cetakBaris);
}