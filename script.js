let nome = prompt ("Qual é o seu nome ?")
console.log(nome)
let idade = Number (prompt("Qual é o sua idade ?"))
console.log(idade)
let resultado = idade + 10;
console.log(resultado)
alert (`sua idade daqui a 10 anos: ${resultado}`)

console.clear

/* O if serve para tomar decisões
é uma estrutura de decisão/condição ultilizida
para executar um bloco de código somente quando a condição for verdadeira

se estiver sol, vamos para a praia
senão ficaremos em casa 
*/

let clima ="sol" 
if(clima == "sol"){
    console.log("partiu praia !!!!")
}

