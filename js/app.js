function alterarStatus(numero) {
    let gameClicado = document.getElementById('game-'+ numero);
    let imagem = gameClicado.querySelector('.dashboard__item__img');
    console.log('Imagem:', imagem);
    let botao = gameClicado.querySelector('.dashboard__item__button');
    console.log('Botão:', botao);
    let nomeJogo = gameClicado.querySelector('.dashboard__item__name');
    console.log('Nome:', nomeJogo);
    let contador = 1;
    const botaoAluguel = document.querySelector('.dashboard__item__button');

    if (imagem.classList.contains('dashboard__item__img--rented')) {
        const confirmacao = confirm('Deseja devolver este jogo?');
        if (confirmacao) {
            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.classList.add('dashboard__item__button');
            botao.textContent = 'Alugar';
            nomeJogo.classList.remove('dashboard__item__name--rented');
            imprimirJogosAlugados();
        }
    } else {
        imagem.classList.add('dashboard__item__img--rented');
        botao.classList.add('dashboard__item__button--return');
        botao.textContent = 'Devolver';
        nomeJogo.classList.add('dashboard__item__name--rented');
        imprimirJogosAlugados();
    }
    return false;
}
function imprimirJogosAlugados() {
    const jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;
    console.log(`📊 Total de jogos alugados: ${jogosAlugados}`);
    
    const jogosAlugadosNomes = document.querySelectorAll('.dashboard__item__name--rented');
    if (jogosAlugadosNomes.length > 0) {
        console.log('🎮 Jogos atualmente alugados:');
        jogosAlugadosNomes.forEach((jogo, index) => {
            console.log(`  ${index + 1}. ${jogo.textContent}`);
        });
    } else {
        console.log('😊 Nenhum jogo alugado no momento.');
    }
}
onclick = "alterarStatus(numero)"