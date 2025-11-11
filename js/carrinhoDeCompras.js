// Variável para armazenar o total
let totalAcumulado = 0;

/** Descrição da função:
 * 
 * Faz a coleta dos dados do produto selecionado e da quantidade desejada,
 * 
 * calcula o valor total do montante de itens e atualiza o carrinho de compras.
 * 
 * Adiciona e exibe o produto no carrinho, bem como o valor total acumulado.
 * 
 * @param {void}| Não aplicável.
 * @returns {void} Não há retorno.
 */
function adicionar() {

    const produto = document.getElementById("produto").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const carrinho = document.getElementById("lista-produtos");
    let valorTotal;

    let itens = {
        "Fone de ouvido - R$100" : {nome: "Fone de ouvido", valorUnitario: 100},
        "Celular - R$1400"       : {nome: "Celular"       , valorUnitario: 1400},
        "Oculus VR - R$5000"     : {nome: "Oculus VR"     , valorUnitario: 5000}
    };
    // Verifica se o produto selecionado existe na lista de itens
    if (!itens[produto]) {
        alert("Produto inválido. Por favor, selecione um produto válido.");
        return;
    }
    // Verifica se a quantidade é um número válido
    if (isNaN(quantidade)) {
        alert("Quantidade inválida. Por favor, insira um número válido.");
        return;
    }

    if (itens[produto]) {
        // Desestruturação para obter nome e valorUnitario do item selecionado
        let { nome, valorUnitario } = itens[produto];
        valorTotal = valorUnitario * quantidade;
        // Chama a função para adicionar o produto ao carrinho
        adicionarProdutos(nome, quantidade, valorTotal.toFixed(2));
    }
    // Atualiza o valor total da compra e exibe no HTML
    let totalDaCompra = document.getElementById("valor-total");
    totalAcumulado += valorTotal;    
    totalDaCompra.textContent = `R$${totalAcumulado.toFixed(2)}`;

    /** Descrição da função:
     * 
     * Coleta o endereço do carrinho de compras no HTML e recebe os parâmetros do produto e
     * 
     * Adiciona o produto ao carrinho de compras exibindo a quantidade, nome e valor total.
     * 
     * @param {string} produto 
     * @param {number} quantidade 
     * @param {number} valor 
     * @returns {void} Não há retorno.
     */
    function adicionarProdutos(produto, quantidade, valor) {
        carrinho.insertAdjacentHTML('beforeend', `
            <section class="carrinho__produtos__produto">
                <span class="texto-azul">${quantidade}x</span> ${produto} <span class="texto-azul">R$${valor}</span>
            </section>
        `);
    }

    quantidade.value = "";
}
/** Descrição da função:
 * 
 * Limpa os campos do carrinho de compras, 
 * 
 * removendo todos os produtos e zerando o valor total.
 * 
 * @param {void}| Não aplicável.
 * @returns {void} Não há retorno.
 */
function limpar() {
    alert("Carrinho limpo com sucesso!");
    const quantidade = document.getElementById("quantidade").value = "";
    const campo = document.getElementById("lista-produtos").innerHTML = "";
    const total = document.getElementById("valor-total").innerHTML = "R$0.00";
    totalAcumulado = 0;
}
