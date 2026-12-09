let teks = ''
for(let a = 97 ; a <= 101 ; a ++){
    teks += '\n'
    for(let b = 1 ; b <= 5 ; b++)
        teks += String.fromCharCode(a) + ' '
}
console.log(teks)