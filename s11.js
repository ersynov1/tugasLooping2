let teks = ''
for(let a = 1 ; a <= 5 ; a++){
    for(let b = 1 ; b <= a ; b++)
        teks += '*'
    teks += '\n'

}console.log(teks)

console.log('')

let teks1 = ''
let c = 1
while(c <= 5){
    let d = 1
    while(d <= c){
        teks1 += '*'
        d++
    }
    teks1 += '\n'
    c++
}console.log(teks1)

console.log('')

let e = 1
let teks2 = ''
do{
    let f = 1
    do{
        teks2 += '*'
        f++
    }while(f <= e)
    teks2 += '\n'
    e++
}while(e <= 5)
console.log(teks2)