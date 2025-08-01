alert("Jogo do número secreto");
let numeroMax = 5000;
let numeroSecreto = parseInt (Math.random () *numeroMax + 1);
console.log (numeroSecreto);
let chute;
let tentativas = 1;



//enquanto o chute não for igual ao numero secreto
while(chute != numeroSecreto){
    chute=prompt(`Escolha um número entre 1 e ${numeroMax}`);

// se o chute for igual o numero secreto exibe a mensagem de voce acertou
if(chute==numeroSecreto){
    break;

}else {
    if(chute>numeroSecreto) {
    alert(`O numero secreto é menor que ${chute}`);
}else {
    alert (`O numero secreto é maior que ${chute}`)
}
//tentativas=tentativas +1;
tentativas++;

 }
}
if(tentativas>1){
    alert(`Você acertou, o numero secreto ${numeroSecreto} com ${tentativas} tentativas`);
}else{
    alert(`Você acertou, o numero secreto ${numeroSecreto} com ${tentativas} tentativa`);
}
