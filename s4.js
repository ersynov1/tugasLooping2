let teks = ''
let jum = 0
for(let a = 1; a <= 5; a++){
    teks += a 
    jum += a 

    a <= 4 ? teks += ' ' : teks += ' = '
}   teks += jum
    console.log(teks)

console.log('')

let b = 1
let ju = 0
let teks1 = ''
while(b <= 5){
    teks1 += b
    ju += b
    b <= 4 ? teks1 += ' ' : teks1 += ' = '
    b++
} teks1 += jum
console.log(teks1)

console.log('')

let c = 1
let jumlah = 0
let teks2 = ''
do{
    teks2 += c
    jumlah += c
    c <= 4 ? teks2 += ' ' : teks2 += ' = '
    
    c++
}while(c <= 5)
teks2 += jum
console.log(teks2)