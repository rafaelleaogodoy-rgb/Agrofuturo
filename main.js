// Função para o botão de aumentar/diminuir letra
let tamanhoFonteAtual = 16;
function alterarFonte(direcao) {
    tamanhoFonteAtual += direcao;
    document.body.style.fontSize = tamanhoFonteAtual + 'px';
}

// Função para o botão de alternar entre claro e escuro
function alternarTema() {
    const html = document.documentElement;
    const temaAtual = html.getAttribute('data-theme');
    if (temaAtual === 'dark') {
        html.removeAttribute('data-theme');
    } else {
        html.setAttribute('data-theme', 'dark');
    }
}

// Função para a IA ler a página
function lerPagina() {
    const textoParaLer = document.getElementById('conteudo-principal').innerText;
    let utterance = new SpeechSynthesisUtterance(textoParaLer);
    utterance.lang = 'pt-BR';
    window.speechSynthesis.speak(utterance);
}

