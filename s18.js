const prompt = require ('prompt-sync')({sigint: true})
let an = Number(prompt('Input Jumlah Perkalian : '))
let teks = ''
let teks1 = ''
for(let i = 1 ; i <= an ; i++){
    teks += '\n'
        teks += 1 + ` x ${i} = ${1 * i}     2 x ${i} = ${2 * i}`
}console.log(teks)