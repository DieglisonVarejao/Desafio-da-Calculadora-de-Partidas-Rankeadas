let saldoJogador = getSaldoJogador(10, 2)
let nivelJogador

if(saldoJogador < 10) {
    nivelJogador = "Ferro"

} else if(saldoJogador >= 11 && saldoJogador <= 20) {
    nivelJogador = "Bronze"

} else if(saldoJogador >= 21 && saldoJogador <= 50) {
    nivelJogador = "Prata"

} else if(saldoJogador >= 51 && saldoJogador <= 80) {
    nivelJogador = "Ouro"

} else if(saldoJogador >= 81 && saldoJogador <= 90) {
    nivelJogador = "Diamante"

} else if(saldoJogador >= 91 && saldoJogador <= 100) {
    nivelJogador = "Lendário"

} else if(saldoJogador >= 101) {
    nivelJogador = "Imortal"
}

console.log("O Herói tem um saldo de " + saldoJogador + " está no nível de " + nivelJogador)

function getSaldoJogador(vitorias, derrotas) {
    let resultadoSaldo = vitorias - derrotas
    return resultadoSaldo
}