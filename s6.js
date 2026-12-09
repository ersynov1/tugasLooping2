let jum = 0
let teks = ''
for(let a = 1 ; a <= 5 ; a++){
    jum += a
    teks += a 
    a <= 4 ? teks += '' :  teks += '__+'
    teks += '\n' 
} teks += jum
console.log(teks)

console.log('')

let b = 0
let teks1 = ''
let jumlah = 0
while(b < 5){
    b++ 
    teks1 += b
    jumlah += b
    b <= 4 ? teks1 += '' : teks1 += '__+'
    teks1 += '\n'
}teks1 += jumlah
console.log(teks1)

console.log('')

let teks2 = ''
let ju = 0
let c = 1
do{
    teks2 += c
    ju += c
    c <= 4 ? teks2 += '' : teks2 += '__+'
    teks2 += '\n'
    c++
}while(c <= 5)
    teks2 += ju
    console.log(teks2)