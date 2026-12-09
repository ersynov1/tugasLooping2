let teks = ''
for(let a = 1 ; a <= 5 ; a++){
    teks += '\n'
    for(let b = 1 ; b <= 5 ; b++)
teks += b + ' '
    
} console.log(teks)

console.log('')

let teks1 = ''
let c = 1
let d = 1
while(c <= 5){
    while(d <= 5){     
    teks1 += d + ' '
    d++
    }console.log(teks1)
    c++
}

console.log('')

let teks2 = ''
let e = 1
do{
    teks2 += e + ' '
    e++
}while(e <= 5)

for(let f = 1; f <= 5; f++){
    console.log(teks2)
}
