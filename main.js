/* O if serve para tomar decisões
é uma estrutura de decisão/condição ultilizida
para executar um bloco de código somente quando a condição for verdadeira

se estiver sol, vamos para a praia
senão ficaremos em casa 
*/

let clima ="sol" 
if (clima == "sol"){
    console.log("partiu praia !!!!")
}
console.clear()
/* Operadores de comparação 
>maior
<menor
== igual generico
=== igual ou valor em tipo
"10" == 10 -> tipo e dado
=>maior ou igual 
<==menor ou igual
!= diferente
*/

if(28 >= 18){
    alert ("já pode ser preso")
}
console.clear()

let nota = 8
let média = 7
if(nota >= média){
    alert ("foi aprovado !!!")
}
else if(nota >= 6){
    alert ("aprovado pro conselho")
} else {
    alert ("Reprovado")
}

// Não existe eslse sem o if, mas existe o if sem eslse 
console.clear()

let periodo1 = "tarde"

if(periodo1 === "manhã" ){
    alert("Bom dia")
}else if(periodo1 ==="tarde"){
    alert("Boa tarde")
}else if (periodo1 === "noite"){
    alert("Boa noite")
}else alert("Está de madrugada, vai dormir")

console.clear()

let valor =  Number(prompt("Qual o valor ?"))
const insento = 756.5

if (valor <= insento){
    alert("Você está insento")
} else alert ("Você receberá uma taxa de 10%")

console.clear()

let Nota = Number(prompt("Qual sua nota ?"))
console.log(Nota)
const nota_fixa = 5

if(Nota > nota_fixa){
    alert ("Você está aprovado")
} else alert ( "Você está reprovado")

console.clear()

let cor1 = prompt("Sua cor favorita?")
console.log(cor1)
let cor2 = prompt("Cor favorita do seu amigo?")
console.log(cor2)
if(cor1 != cor2 ){
    alert(" Falso ")
} else alert("verdadeiro")

console.clear()

let Valor = Number(prompt("Qual seu valor?"))
console.log(Valor)
const valor_fixo = 50

if(Valor <= valor_fixo){
    alert("Valor baixo")
} else alert(`Valor é igual a ${ Valor*100}`)

console.clear()

let numero = Number(prompt("Qual o número e 0 a 10 ?"))
console.log(numero)
const segredo = 3

if ( numero == segredo){
    alert("Acertou !!!")
} else alert("Errou")
