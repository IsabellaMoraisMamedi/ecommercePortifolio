// Lógica da Página do Carrinho
if (document.getElementById('cart-items')) {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSubtotalElement = document.getElementById('cart-subtotal');
    const finishWhatsappBtn = document.getElementById('finish-whatsapp-btn');
    
    // Número WhatsApp (FICTÍCIO)
    const WHATSAPP_NUMBER = "5511987654321"; // Exemplo

    // Funções do Carrinho (REPLICADAS para garantir que funcionem mesmo 
    // se o usuário abrir direto o carrinho)
    function getCarrinho() {
        return JSON.parse(localStorage.getItem('carrinho')) || [];
    }

    function salvarCarrinho(carrinho) {
        localStorage.setItem('carrinho', JSON.stringify(carrinho));
    }

    function removerDoCarrinho(produtoId) {
        let carrinho = getCarrinho();
        carrinho = carrinho.filter(item => item.id !== produtoId);
        salvarCarrinho(carrinho);
        renderizarCarrinho();
    }

    function atualizarQuantidade(produtoId, novaQuantidade) {
        let carrinho = getCarrinho();
        const item = carrinho.find(item => item.id === produtoId);
        if (item) {
            item.quantidade = parseInt(novaQuantidade);
            if (item.quantidade <= 0) {
                removerDoCarrinho(produtoId);
                return;
            }
            salvarCarrinho(carrinho);
            renderizarCarrinho();
        }
    }

    // Função para renderizar (FORMA DE OBTER O PRODUTO FINAL) o carrinho
    function renderizarCarrinho() {
        const carrinho = getCarrinho();
        cartItemsContainer.innerHTML = '';
        let subtotal = 0;

        if (carrinho.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Seu carrinho está vazio. <a href="produtos.html">Explore nossos produtos!</a></p>';
            cartSubtotalElement.textContent = 'R$ 0,00';
            finishWhatsappBtn.disabled = true;
            return;
        }

        carrinho.forEach(item => {
            const itemTotal = item.preco * item.quantidade;
            subtotal += itemTotal;

            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <img src="${item.imagem}" alt="${item.nome}" class="cart-item-image">
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.nome}</h4>
                    <p class="cart-item-price">Preço Unitário: R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
                    <div class="cart-item-controls">
                        <label for="qty-${item.id}">Qtd:</label>
                        <input type="number" id="qty-${item.id}" class="item-quantity" data-id="${item.id}" value="${item.quantidade}" min="1">
                        <button class="btn-remove" data-id="${item.id}"><i class="fas fa-trash-alt"></i> Remover</button>
                    </div>
                </div>
                <p class="cart-item-total">Total: R$ ${itemTotal.toFixed(2).replace('.', ',')}</p>
            `;
            cartItemsContainer.appendChild(cartItem);
        });

        cartSubtotalElement.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        finishWhatsappBtn.disabled = false;

        // Adiciona eventos de controle
        document.querySelectorAll('.item-quantity').forEach(input => {
            input.addEventListener('change', (e) => {
                const produtoId = parseInt(e.target.dataset.id);
                atualizarQuantidade(produtoId, e.target.value);
            });
        });

        document.querySelectorAll('.btn-remove').forEach(button => {
            button.addEventListener('click', (e) => {
                const produtoId = parseInt(e.target.closest('button').dataset.id);
                removerDoCarrinho(produtoId);
            });
        });
    }

    // Lógica do BOTÃO FINALIZAR via WhatsApp
    finishWhatsappBtn.addEventListener('click', () => {
        const carrinho = getCarrinho();
        let subtotal = 0;
        let mensagem = "Olá! Gostaria de finalizar meu pedido na Elegance:\n\n";

        carrinho.forEach(item => {
            const itemTotal = item.preco * item.quantidade;
            subtotal += itemTotal;
            mensagem += `* ${item.quantidade}x ${item.nome} (R$ ${item.preco.toFixed(2).replace('.', ',')})\n`;
        });

        mensagem += `\n*Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        mensagem += "\n\nAguardamos seu contato para prosseguir com a compra!";

        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
        window.open(url, '_blank');
    });

    // Renderiza o carrinho ao carregar a página
    renderizarCarrinho();
}
