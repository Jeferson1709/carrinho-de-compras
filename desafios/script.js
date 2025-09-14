
function capturarValores() {
    let campoIdade = document.getElementById('campoIdade').value;
    let campoNome = document.getElementById('campoNome').value;
    let exibirNomeIdade = document.getElementById('mostraNome');


    exibirNomeIdade.innerHTML =`<span>Seu nome é ${campoNome} e sua idade ${campoIdade}.</span>` ;
}

function modificarConteudo() {
    let paragrafo = document.getElementById('meuParagrafo');
    paragrafo.textContent ='O paragrafo foi modificado...';
}

let a, b,resultado;
a= 10;
b = 15;
resultado = a +b;

console.log(`A soma de ${a} + ${b} é igual a ${resultado}`);



let frase ='JavaScrip é demais, vamos codar ?';
let sentenca1 =frase.split(',')[0];
let sentenca2 =frase.split(',')[1];

console.log(sentenca1)
console.log(sentenca2)

let numeros = '1,2,3,4,5,6,7,8,9,10'
for (let index = 0; index < numeros.split(',').length; index++) {
    console.log(numeros.split(',')[index]);
    
}
const numerosSeparados = "10,20,30,40,50";
const arrayNumeros = numerosSeparados.split(',');
console.log(arrayNumeros);