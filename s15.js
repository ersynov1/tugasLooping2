let teks =''
for(let i = 1 ; i <= 5 ; i++){
    for(let a = 1 ; a <= 5 - i ; a++){
        teks += ' '
}
for(let u = 1 ; u <= i ; u++){
    teks += '* '
}
teks += '\n'
}
console.log(teks)