let teks = ''
let jum = 0
for(let a = 2 ; a <= 10 ; a += 2){
    teks += a
    jum += a
    a < 10 ? teks += ' + ' : teks += ' = '
}teks += jum
console.log(teks)

console.log('')

let teks1 = ''
let jumlah = 0
let b = 2
while(b <= 10){
    teks1 += b
    jumlah += b
    b < 10 ? teks1 += ' + ' : teks1 += ' = '
    b += 2
}teks1 += jumlah
console.log(teks1)

console.log('')

let teks2 = ''
let ju = 0
let c = 2
do{
    teks2 += c
    ju += c
    c < 10 ? teks2 += ' + ' : teks2 += ' = '
    c += 2
}while(c <= 10)
    teks2 += ju
    console.log(teks2)