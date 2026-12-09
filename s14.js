let teks = ''
for(let a = 1 ; a <= 4 ; a ++){
    for(let b = 1 ; b <= a ; b++)
        teks += '*'
    teks += '\n'
}console.log(teks)
console.log('*******')
let teks1 = ''
for(let c = 1 ; c <= 4 ; c++){
    for(let d = 4 ; d >= c ; d--)
        teks1 += '*'
    teks1 += '\n'
}console.log(teks1)