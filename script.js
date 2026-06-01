/** Função que calcula a Combinação Simples C(n, k) de forma otimizada
 * Evita estouro de pilha e processamento desnecessário com fatoriais massivos.
 */
function combinacao(n, k) {
    let resultado = 1;
    for (let i = 1; i <= k; i++) {
        resultado *= (n - k + i) / i;
    }
    return Math.round(resultado);
}

/**
 * Executa o cálculo probabilístico com base na escolha do usuário
 */
function calcularProbabilidades() {
    // Obtém o número de dezenas que o usuário selecionou
    const j = parseInt(document.getElementById('qtdNumeros').value);
    
    // Constante do total de números do volante da Mega-Sena
    const totalNumerosDoVolante = 60;
    
    // Total de combinações possíveis gerais de 6 números no universo de 60
    const totalEspacoAmostral = combinacao(totalNumerosDoVolante, 6);

    // 1. Cálculo da SENA (Acertar 6 números)
    const combinacoesSena = combinacao(j, 6);
    const chanceSena = Math.round(totalEspacoAmostral / combinacoesSena);

    // 2. Cálculo da QUINA (Acertar 5 números)
    // Combina 5 acertos dentre os marcados * 1 erro nos números restantes desmarcados
    const combinacoesQuina = combinacao(j, 5) * combinacao(totalNumerosDoVolante - j, 1);
    const chanceQuina = Math.round(totalEspacoAmostral / combinacoesQuina);

    // 3. Cálculo da QUADRA (Acertar 4 números)
    // Combina 4 acertos dentre os marcados * 2 erros nos números restantes desmarcados
    const combinacoesQuadra = combinacao(j, 4) * combinacao(totalNumerosDoVolante - j, 2);
    const chanceQuadra = Math.round(totalEspacoAmostral / combinacoesQuadra);

    // Manipula a interface para exibir os resultados na tela
    const painelResultado = document.getElementById('resultado');
    painelResultado.style.display = 'block';
    
    document.getElementById('resSena').innerHTML = 
        `Sena (6 acertos): 1 em <strong>${chanceSena.toLocaleString('pt-BR')}</strong>`;
        
    document.getElementById('resQuina').innerHTML = 
        `Quina (5 acertos): 1 em <strong>${chanceQuina.toLocaleString('pt-BR')}</strong>`;
        
    document.getElementById('resQuadra').innerHTML = 
        `Quadra (4 acertos): 1 em <strong>${chanceQuadra.toLocaleString('pt-BR')}</strong>`;
}