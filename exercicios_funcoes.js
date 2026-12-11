function validarCadastro(nome, idade, email) {
    if (nome.length >= 3 && idade >= 18 && email.includes("@")) {
        return true;
    } else {
        return false;
    }
}

console.log("QUESTÃO 1:");
console.log(validarCadastro("Carlos", 20, "carlos@email.com")); 
console.log(validarCadastro("Jo", 17, "jo@email.com")); 


const calcularPrecoFinal = (valorProduto, tipoPagamento) => {
    let valorFinal = valorProduto;

    if (tipoPagamento === "pix") {
        valorFinal = valorProduto * 0.90;
    } else if (tipoPagamento === "boleto") {
        valorFinal = valorProduto * 0.95;
    } else if (tipoPagamento === "credito") {
        valorFinal = valorProduto;
    }

    return valorFinal.toFixed(2);
};

console.log("\nQUESTÃO 2:");
console.log(calcularPrecoFinal(100, "pix")); 
console.log(calcularPrecoFinal(100, "boleto"));
console.log(calcularPrecoFinal(100, "credito")); 


function gerarLog(mensagem, nivel = "INFO", origem = "SISTEMA") {
    return `[${nivel}] [${origem}] - ${mensagem}`;
}

console.log("\nQUESTÃO 3:");
console.log(gerarLog("Aplicação iniciada"));
console.log(gerarLog("Erro encontrado", "ERROR"));
console.log(gerarLog("Usuário conectado", "INFO", "LOGIN"));



function processarPedidos(valoresPedidos, callbackAplicarTaxa) {
    const pedidosAtualizados = valoresPedidos.map(callbackAplicarTaxa);

    return pedidosAtualizados;
}

const adicionarTaxa = (valor) => {
    return valor + 5;
};

console.log("\nQUESTÃO 4:");

const pedidos = [100, 200, 150, 50];

const pedidosComTaxa = processarPedidos(pedidos, adicionarTaxa);

console.log("Pedidos originais:", pedidos);
console.log("Pedidos com taxa:", pedidosComTaxa);
