// Dados dos produtos: massas e pizzas
const produtos = {
    massas: [
        { id: 'massa1', nome: 'Carbonara Clássico', preco: 25.00, imagem: 'caminho/para/imagem1.jpg' },
        { id: 'massa2', nome: 'Bolognesa Tradicional', preco: 22.00, imagem: 'caminho/para/imagem2.jpg' },
        { id: 'massa3', nome: 'Massa ao Pesto com Tomate Cereja', preco: 28.00, imagem: 'caminho/para/imagem3.jpg' }
    ],
    pizzas: [
        { id: 'pizza1', nome: 'Pizza Margherita', preco: 35.00, imagem: 'caminho/para/imagem4.jpg' },
        { id: 'pizza2', nome: 'Pizza de Pepperoni', preco: 40.00, imagem: 'caminho/para/imagem5.jpg' },
        { id: 'pizza3', nome: 'Pizza de Quatro Queijos', preco: 42.00, imagem: 'caminho/para/imagem6.jpg' }
    ]
};

// Seletor de elementos HTML
const massasSection = document.getElementById('massas');
const pizzasSection = document.getElementById('pizzas');
const listaPedido = document.getElementById('lista-pedido');
const totalPedido = document.getElementById('total-pedido');
const finalizarPedidoBtn = document.getElementById('finalizar-pedido');

// Carrinho de compras
let carrinho = [];

// Função para renderizar os produtos na página
function renderizarProdutos() {
    for (const categoria in produtos) {
        const secao = categoria === 'massas' ? massasSection : pizzasSection;

        produtos[categoria].forEach(produto => {
            const itemDiv = document.createElement('div');
            itemDiv.classList.add('item');
            itemDiv.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}" class="item-img">
                <div class="item-info">
                    <h4>${produto.nome}</h4>
                    <p>R$ ${produto.preco.toFixed(2)}</p>
                </div>
                <div class="item-actions">
                    <button class="adicionar-btn" data-id="${produto.id}">Adicionar</button>
                </div>
            `;
            secao.appendChild(itemDiv);
        });
    }
}

// Função para adicionar um produto ao carrinho
function adicionarAoCarrinho(produtoId) {
    const produtoEncontrado = produtos.massas.find(p => p.id === produtoId) || produtos.pizzas.find(p => p.id === produtoId);
    
    if (produtoEncontrado) {
        carrinho.push(produtoEncontrado);
        atualizarCarrinho();
    }
}

// Função para remover um produto do carrinho
function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

// Função para atualizar a exibição do carrinho
function atualizarCarrinho() {
    listaPedido.innerHTML = '';
    let total = 0;

    carrinho.forEach((item, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.nome} - R$ ${item.preco.toFixed(2)}</span>
            <button class="remover-btn" data-index="${index}">Remover</button>
        `;
        listaPedido.appendChild(li);
        total += item.preco;
    });

    totalPedido.textContent = `R$ ${total.toFixed(2)}`;
}

// Event Listeners:
// Adiciona um evento de clique para os botões "Adicionar"
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('adicionar-btn')) {
        const produtoId = e.target.dataset.id;
        adicionarAoCarrinho(produtoId);
    }
});

// Adiciona um evento de clique para os botões "Remover"
listaPedido.addEventListener('click', (e) => {
    if (e.target.classList.contains('remover-btn')) {
        const index = e.target.dataset.index;
        removerDoCarrinho(index);
    }
});

// Evento de clique para o botão "Finalizar Pedido"
finalizarPedidoBtn.addEventListener('click', () => {
    if (carrinho.length === 0) {
        alert('O seu carrinho está vazio. Adicione produtos para continuar.');
        return;
    }

    const numeroWhatsApp = '5521999999999'; // <-- SUBSTITUA PELO SEU NÚMERO
    let mensagem = '*Meu Pedido:*%0A%0A';
    let total = 0;

    carrinho.forEach(item => {
        mensagem += `- ${item.nome} (R$ ${item.preco.toFixed(2)})%0A`;
        total += item.preco;
    });
    
    mensagem += `%0A*Total:* R$ ${total.toFixed(2)}`;

    const urlWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;
    window.open(urlWhatsApp, '_blank');
});

// Inicia o app, renderizando os produtos
renderizarProdutos();