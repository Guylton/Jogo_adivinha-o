const numeroSecreto = Math.floor(Math.random() * 100) + 1;
const maxtentativas = 10;
let tentativasrestantes = maxtentativas;
let jogoencerrado = false;

function verificação() {
    if (jogoencerrado) {
        return;
    }
    const campopalpite = document.getElementById('palpite');
    const palpite = parseInt(campopalpite.value, 10);
    const resultado = document.getElementById("resultado");
    if (isNaN(palpite) || palpite < 1 || palpite > 100 || Number(campopalpite.value) !== palpite) {
        resultado.textContent = "Por favor, insira um número válido entre 1 e 100.";
        return;
    }
    tentativasrestantes--;

    document.getElementById("tentativas").textContent = "Tentativas restantes: " + tentativasrestantes;

    if (palpite === numeroSecreto) {
        resultado.textContent = "Parabéns! Você acertou o número secreto!";
        jogoencerrado = true;
    } else if (tentativasrestantes === 0) {
        resultado.textContent = "Fim de jogo! O número secreto era: " + numeroSecreto;
        jogoencerrado = true;
    } else if (palpite <numeroSecreto) {
        resultado.textContent = "Tente um número maior!";
    } else {
        resultado.textContent = "Tente um número menor!";
    }
}
