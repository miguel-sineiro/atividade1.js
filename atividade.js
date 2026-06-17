function formatarPrecoComMath(valorDigitado) {
    let numero = Number(valorDigitado);
    
    let valorFormatado = Math.round(numero * 100) / 100;
    
    return valorFormatado.toFixed(2);
}

let valorFrentista = 4.940;
let valorExibido = formatarPrecoComMath(valorFrentista);

console.log("Valor digitado = " + valorFrentista);
console.log("Para o usuário = " + valorExibido);