let teks = ''
for(let b = 1 ; b <= 5 ; b ++){
    teks += '\n'
    for(let c = 1 ; c <= 5 ; c ++)
    teks += 'a '
}
console.log(teks)

console.log('')

let teks1 = ''
let d = 1

while(d <= 5){
    teks1 += '\n'
    let e = 1
    while(e <= 5){
        teks1 += 'a '
        e++
    }
    d++
}console.log(teks1)

console.log('')

let teks2 = ''
let f = 1
do{
    teks2 += '\n'
    let g = 1
    do{
        teks2 += 'a '
        g++
    }while(g <= 5)
    f++
}while(f <= 5)
console.log(teks2)