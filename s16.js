let teks1 =''
for(let i = 1 ; i <= 5 ; i++){
    for(let a = 1 ; a <= 5 - i ; a++){
        teks1 += ' '
}
for(let u = 1 ; u <= i ; u++){
    teks1 += '* '
}
teks1 += '\n'
}
console.log(teks1)

let teks = ''
let baris = 5;

for (let i = baris; i >= 1; i--) {
  let spasi = "";
  let bintang = "";

  for (let j = 1; j <= baris - i; j++) {
    spasi += " ";
  }

  for (let k = 1; k <= i; k++) {
    bintang += "* ";
  }

  console.log(spasi + bintang);
}