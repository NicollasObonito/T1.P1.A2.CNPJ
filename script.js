function buscarCNPJ() {
    const input = document.getElementById('cnpjInput');
    const cnpj = input.value.replace(/\D/g, ''); // Limpa qualquer símbolo
    const erroMsg = document.getElementById('erroMsg');
    const resultadoDiv = document.getElementById('resultado');

    // Limpeza inicial
    erroMsg.innerText = "";
    resultadoDiv.style.display = "none";

    if (cnpj.length !== 14) {
        erroMsg.innerText = "❌ Digite os 14 números do CNPJ.";
        return;
    }

    erroMsg.innerText = "⏳ Consultando...";

    // Remove scripts de consultas anteriores para não acumular
    const scriptsAntigos = document.querySelectorAll('script[src*="receitaws"]');
    scriptsAntigos.forEach(s => s.remove());

    // Cria a chamada via JSONP
    const script = document.createElement('script');
    script.src = `https://receitaws.com.br/v1/cnpj/${cnpj}?callback=retornoAPI`;
    document.body.appendChild(script);
}

// Esta função precisa estar no "window" para ser achada pela API
window.retornoAPI = function(dados) {
    const resultadoDiv = document.getElementById('resultado');
    const erroMsg = document.getElementById('erroMsg');

    if (dados.status === "ERROR") {
        erroMsg.innerText = "❌ " + (dados.message || "CNPJ não encontrado ou limite excedido.");
        return;
    }

    // Preenche o HTML com os dados recebidos
    document.getElementById('res_nome').innerText = dados.nome;
    document.getElementById('res_situacao').innerText = dados.situacao;
    document.getElementById('res_atividade').innerText = dados.atividade_principal[0].text;
    document.getElementById('res_capital').innerText = "R$ " + dados.capital_social;

    // Mostra o card de informações
    erroMsg.innerText = "";
    resultadoDiv.style.display = "block";
};