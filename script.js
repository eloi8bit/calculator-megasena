function combinacao(n, k) {
    let resultado = 1;
    for (let i = 1; i <= k; i++) {
        resultado *= (n - k + i) / i;
    }
    return Math.round(resultado);
}

function calcularProbabilidades() {
    const j = parseInt(document.getElementById('qtdNumeros').value);
    
    const totalNumerosDoVolante = 60;

    const totalEspacoAmostral = combinacao(totalNumerosDoVolante, 6);

    const combinacoesSena = combinacao(j, 6);
    const chanceSena = Math.round(totalEspacoAmostral / combinacoesSena);

    const combinacoesQuina = combinacao(j, 5) * combinacao(totalNumerosDoVolante - j, 1);
    const chanceQuina = Math.round(totalEspacoAmostral / combinacoesQuina);

    const combinacoesQuadra = combinacao(j, 4) * combinacao(totalNumerosDoVolante - j, 2);
    const chanceQuadra = Math.round(totalEspacoAmostral / combinacoesQuadra);

    const painelResultado = document.getElementById('resultado');
    painelResultado.style.display = 'block';
    
    document.getElementById('resSena').innerHTML = 
        `Sena (6 acertos): 1 em <strong>${chanceSena.toLocaleString('pt-BR')}</strong>`;
        
    document.getElementById('resQuina').innerHTML = 
        `Quina (5 acertos): 1 em <strong>${chanceQuina.toLocaleString('pt-BR')}</strong>`;
        
    document.getElementById('resQuadra').innerHTML = 
        `Quadra (4 acertos): 1 em <strong>${chanceQuadra.toLocaleString('pt-BR')}</strong>`;
}
