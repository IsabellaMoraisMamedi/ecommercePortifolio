// Lista de Produtos
const PRODUTOS = [
    { id: 1, nome: "Vestido de Seda Nude", preco: 299.90, imagem: "produto_01_vestido_bege.png", categoria: "roupas", descricao: "Vestido midi em seda, caimento leve e elegante." },
    { id: 2, nome: "Bolsa Mini Rosa Pastel", preco: 189.50, imagem: "produto_02_bolsa_rosa.png", categoria: "acessorios", descricao: "Mini bolsa estruturada em couro vegano, fecho dourado discreto." },
    { id: 3, nome: "Sandália Salto Fino Nude", preco: 159.90, imagem: "produto_03_sandalia_nude.png", categoria: "sapatos", descricao: "Sandália de tiras finas em tom nude, salto médio e elegante." },
    { id: 4, nome: "Blazer Oversized Branco", preco: 349.90, imagem: "produto_04_blazer_branco.png", categoria: "roupas", descricao: "Blazer em linho branco, modelagem oversized para um look moderno." },
    { id: 5, nome: "Brincos Argola Dourada", preco: 79.90, imagem: "produto_05_brincos_dourados.png", categoria: "acessorios", descricao: "Pequenos brincos de argola em banho dourado, minimalistas e chiques." },
    { id: 6, nome: "Saia Midi Plissada Rosa", preco: 199.90, imagem: "produto_06_saia_midi_rosa.png", categoria: "roupas", descricao: "Saia midi plissada em tecido leve, cor rosa claro, movimento e sofisticação." },
    { id: 7, nome: "Suéter Cashmere Bege", preco: 279.90, imagem: "produto_07_sueter_bege.png", categoria: "roupas", descricao: "Suéter em cashmere macio, cor bege suave, ideal para dias mais frescos." },
    { id: 8, nome: "Cinto Fino Nude Dourado", preco: 89.90, imagem: "produto_08_cinto_fino_nude.png", categoria: "acessorios", descricao: "Cinto fino em couro nude com fivela dourada discreta." }
];

// Funções do Carrinho (Compartilhadas)
function getCarrinho() {
    return JSON.parse(localStorage.getItem('carrinho')) || [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function adicionarAoCarrinho(produtoId) {
    const produto = PRODUTOS.find(p => p.id === produtoId);
    if (!produto) return;

    const carrinho = getCarrinho();
    const itemExistente = carrinho.find(item => item.id === produtoId);

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({ ...produto, quantidade: 1 });
    }

    salvarCarrinho(carrinho);
    alert(`"${produto.nome}" adicionado ao carrinho!`);
}

// Lógica da Página de Produtos
if (document.getElementById('product-list')) {
    const productList = document.getElementById('product-list');
    const categoryFilter = document.getElementById('category-filter');

    // Função para renderizar os produtos
    function renderizarProdutos(filtroCategoria = 'todos') {
        productList.innerHTML = ''; // Limpa a lista

        const produtosFiltrados = PRODUTOS.filter(produto => {
            return filtroCategoria === 'todos' || produto.categoria === filtroCategoria;
        });

        if (produtosFiltrados.length === 0) {
            productList.innerHTML = '<p class="no-products">Nenhum produto encontrado nesta categoria.</p>';
            return;
        }

        produtosFiltrados.forEach(produto => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');
            productCard.innerHTML = `
                <img src="${produto.imagem}" alt="${produto.nome}" class="product-image">
                <div class="product-info">
                    <h4 class="product-name">${produto.nome}</h4>
                    <p class="product-description">${produto.descricao}</p>
                    <p class="product-price">R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
                    <button class="btn btn-primary btn-add-to-cart" data-id="${produto.id}">Adicionar ao Carrinho</button>
                </div>
            `;
            productList.appendChild(productCard);
        });

        // Adiciona evento de clique aos botões "Adicionar ao Carrinho"
        document.querySelectorAll('.btn-add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const produtoId = parseInt(e.target.dataset.id);
                adicionarAoCarrinho(produtoId);
            });
        });
    }

    // Evento de filtro
    categoryFilter.addEventListener('change', (e) => {
        renderizarProdutos(e.target.value);
    });

    // Renderiza produtos ao carregar a página
    renderizarProdutos(categoryFilter.value);
}
