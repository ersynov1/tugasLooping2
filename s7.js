let teks = ''
let jum = 0
for(let a = 1 ; a <= 5 ; a += 2){
    teks += a
    jum += a

    a <= 4 ? teks += ' + ' : teks += ' = '
} teks += jum
console.log(teks)

console.log('')

let b = 1
let teks1 = ''
let jumlah = 0 
while (b <= 5){
    teks1 += b
    jumlah += b
    b <= 4 ? teks1 += ' + ' : teks1 += ' = '
    b += 2
}teks1 += jumlah
console.log(teks1)

console.log('')

let c = 1
let teks2 = ''
let ju = 0
do{
    teks2 += c
    ju += c
    c <= 4 ? teks2 += ' + ' : teks2 += ' = '
    c += 2
}while(c <= 5)
teks2 += ju
console.log(teks2)