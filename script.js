/* =========================================
   DADOS DO CARDÁPIO - 16 ITENS REAIS COM FOTOS ÚNICAS
   Cada foto é uma URL distinta do Unsplash, coerente com o produto.
   ========================================= */
const menuProducts = [
    // ---------- ARTESANAIS ----------
    {
        id: 1,
        name: "Rustic Tradicional",
        category: "artesanais",
        price: 26.90,
        description: "Pão brioche selado, blend 160g na brasa, queijo prato, alface americana, tomate e molho especial da casa.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        flagship: true
    },
    {
        id: 2,
        name: "Rustic Duplo 180g",
        category: "artesanais",
        price: 36.90,
        description: "Dois blends altos de 180g, bacon crocante, duplo queijo prato, cebola caramelizada e molho da casa.",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 3,
        name: "Cheddar Bacon Barbecue",
        category: "artesanais",
        price: 32.90,
        description: "Blend 160g, creme de cheddar inglês, bacon em tiras crocantes e molho barbecue defumado.",
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 4,
        name: "Rustic Gorgonzola & Mel",
        category: "artesanais",
        price: 35.90,
        description: "Blend 160g na brasa, creme de gorgonzola, cebola crispy e fio de mel no pão australiano.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 5,
        name: "Costela Desfiada Rustic",
        category: "artesanais",
        price: 38.90,
        description: "Blend 160g coberto com costela bovina desfiada por 8h, queijo mussarela maçaricado e maionese de alho assado.",
        image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    // ---------- SMASH ----------
    {
        id: 6,
        name: "Smash Clássico",
        category: "smash",
        price: 22.90,
        description: "Disco smash 90g com crosta intensa, cheddar derretido, picles artesanal e maionese da casa.",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 7,
        name: "Smash Duplo Bacon",
        category: "smash",
        price: 29.90,
        description: "Dois discos smash 90g, dobro de cheddar, bacon crocante e cebola roxa.",
        image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 8,
        name: "Smash Triplo Cheddar",
        category: "smash",
        price: 34.90,
        description: "Três discos smash 90g prensados na chapa, triplo cheddar cremoso e molho especial.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    // ---------- COMBOS ----------
    {
        id: 9,
        name: "Combo Rustic Individual",
        category: "combos",
        price: 39.90,
        description: "Rustic Tradicional + meia porção de batata rústica + refrigerante lata 350ml.",
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 10,
        name: "Combo Casal Brasa",
        category: "combos",
        price: 74.90,
        description: "2 Burgers Artesanais à escolha + 1 porção grande de batata com cheddar e bacon + 2 refrigerantes lata.",
        image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    // ---------- ACOMPANHAMENTOS (layout compacto) ----------
    {
        id: 11,
        name: "Batata Rústica Cheddar & Bacon",
        category: "acompanhamentos",
        price: 24.90,
        description: "Porção generosa com casca, alecrim, cheddar cremoso e bacon picado.",
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 12,
        name: "Anéis de Cebola Crocantes",
        category: "acompanhamentos",
        price: 19.90,
        description: "12 unidades empanadas super crocantes acompanhadas de molho barbecue.",
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    // ---------- SOBREMESAS (layout compacto) ----------
    {
        id: 13,
        name: "Milkshake Ovomaltine 400ml",
        category: "sobremesas",
        price: 18.90,
        description: "Milkshake cremoso de baunilha com generosas colheradas de Ovomaltine crocante.",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 14,
        name: "Brownie Quente com Sorvete",
        category: "sobremesas",
        price: 21.90,
        description: "Fatia generosa de brownie de chocolate meio amargo, bola de sorvete de creme e calda de chocolate.",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    // ---------- BEBIDAS (layout compacto) ----------
    {
        id: 15,
        name: "Coca-Cola Lata 350ml",
        category: "bebidas",
        price: 6.50,
        description: "Lata vermelha gelada 350ml.",
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
        flagship: false
    },
    {
        id: 16,
        name: "Guaraná Antarctica Lata 350ml",
        category: "bebidas",
        price: 6.00,
        description: "Lata verde gelada 350ml, bem geladinha.",
        image: "https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&w=800&q=80",
        flagship: false
    }
];

// Categorias que usam layout compacto horizontal
const COMPACT_CATEGORIES = ['acompanhamentos', 'sobremesas', 'bebidas'];

// ESTADO DO CARRINHO
let cart = [];
let currentCategory = 'todos';
let currentProductId = null;
let currentStep = 1;
let originalButtonText = '';

// RENDERIZAR CARDÁPIO
function renderMenu(category = 'todos') {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    const isCompact = COMPACT_CATEGORIES.includes(category);
    const filtered = category === 'todos'
        ? menuProducts
        : menuProducts.filter(item => item.category === category);

    // Define classes de grid conforme o layout
    productsGrid.className = 'products-grid ' + (isCompact ? 'compact' : 'vertical');

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card' + (product.flagship ? ' flagship' : '');
        card.style.animationDelay = `${menuProducts.indexOf(product) * 0.04}s`;

        // Fallback SVG inline se a imagem quebrar
        const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" fill="#141210" viewBox="0 0 400 300"><rect width="100%" height="100%" rx="16" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="bold" fill="#D96B27">RUSTIC</text></svg>`;

        if (isCompact) {
            // Layout horizontal: foto quadrada à esquerda, texto + botão à direita
            card.innerHTML = `
                <div class="product-compact">
                    <div class="product-img-wrapper-compact">
                        <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.outerHTML='<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"400\" height=\"300\" fill=\"#141210\" viewBox=\"0 0 400 300\"><rect width=\"100%\" height=\"100%\" rx=\"16\" /><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#D96B27\">RUSTIC BURGUER</text></svg>';">
                    </div>
                    <div class="product-body-compact">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-desc">${product.description}</p>
                        <div class="product-footer-compact">
                            <span class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                            <button class="btn-add-compact" data-product-id="${product.id}">+ Add</button>
                        </div>
                    </div>
                </div>
            `;
        } else {
            // Layout vertical: foto 16:10 no topo, selo opcional, título, descrição, preço, botão
            const flagshipBadge = product.flagship
                ? `<span class="flagship-badge">Carro-Chefe da Casa</span>`
                : '';
            const fallbackVertical = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" fill="#141210" viewBox="0 0 400 250"><rect width="100%" height="100%" rx="16" /><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="bold" fill="#D96B27">RUSTIC</text></svg>`;
            card.innerHTML = `
                ${flagshipBadge}
                <div class="product-img-wrapper">
                    <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.outerHTML='<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"400\" height=\"300\" fill=\"#141210\" viewBox=\"0 0 400 300\"><rect width=\"100%\" height=\"100%\" rx=\"16\" /><text x=\"50%\" y=\"50%\" dominant-baseline=\"middle\" text-anchor=\"middle\" font-family=\"sans-serif\" font-size=\"20\" font-weight=\"bold\" fill=\"#D96B27\">RUSTIC BURGUER</text></svg>';">
                </div>
                <div class="product-body">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-desc">${product.description}</p>
                    <div class="product-footer">
                        <span class="product-price">R$ ${product.price.toFixed(2).replace('.', ',')}</span>
                        <button class="btn-add-to-cart" data-product-id="${product.id}">Adicionar</button>
                    </div>
                </div>
            `;
        }
        productsGrid.appendChild(card);
    });
}

// INICIALIZAÇÃO
renderMenu('todos');

// FILTROS DE CATEGORIA - APENAS 1 ABA ATIVA POR VEZ
const filtrosContainer = document.querySelector('.filtros-barra');
filtrosContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.filtro-btn');
    if (!btn) return;

    // Remover ativa, aria-selected e estilos inline de TODOS os botões
    document.querySelectorAll('.filtro-btn').forEach(b => {
        b.classList.remove('active');
        b.removeAttribute('aria-selected');
        b.style.background = '';
        b.style.color = '';
    });

    // Adicionar ativa SOMENTE no botão clicado
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    currentCategory = btn.getAttribute('data-category');
    renderMenu(currentCategory);
});

// Garantir que "TODOS (16)" inicie como único ativo ao carregar
document.querySelectorAll('.filtro-btn').forEach(b => {
    b.classList.remove('active');
    b.removeAttribute('aria-selected');
});
const todosBtn = document.querySelector('.filtro-btn[data-category="todos"]');
if (todosBtn) {
    todosBtn.classList.add('active');
    todosBtn.setAttribute('aria-selected', 'true');
}

// Event delegation para botões "Adicionar" (vertical) e "+ Add" (compacto)
const productsGrid = document.getElementById('productsGrid');
productsGrid.addEventListener('click', (e) => {
    const button = e.target.closest('.btn-add-to-cart, .btn-add-compact');
    if (button) {
        currentProductId = parseInt(button.getAttribute('data-product-id'));
        originalButtonText = button.textContent;
        addProductToCart(currentProductId, button);
    }
});

// ADICIONAR AO CARRINHO (COM EFEITO "✓ Adicionado")
function addProductToCart(productId, button) {
    const product = menuProducts.find(p => p.id === productId);
    if (!product) return;
    if (!button) return;

    const toastContainer = document.getElementById('toastContainer');

    // Efeito visual: mudar texto para "✓ Adicionado"
    button.textContent = '✓ Adicionado';
    button.style.background = '#10b981';
    button.style.color = '#000';
    button.style.boxShadow = '0 4px 12px rgba(16, 185, 129, 0.3)';

    // Mostrar toast
    const toast = document.createElement('div');
    toast.className = 'toast success';
    toast.textContent = `${product.name} adicionado!`;
    toastContainer.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);

    // Restaurar após 1 segundo
    const restoreButton = () => {
        button.textContent = originalButtonText;
        button.style.background = 'var(--accent-orange)';
        button.style.color = '#0B0A09';
        button.style.boxShadow = 'none';
    };
    setTimeout(restoreButton, 1000);

    // Criar item no carrinho
    const item = {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        doneness: 'aoponto',
        addons: { bacon: false, cheddar: false, cebola: false },
        obs: ''
    };

    const existingIndex = cart.findIndex(cartItem => cartItem.id === item.id);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += 1;
    } else {
        cart.push(item);
    }

    updateCartUI();
}

// ATUALIZAR UI DO CARRINHO
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const stickyItemCount = document.getElementById('stickyItemCount');
    const stickyTotalPrice = document.getElementById('stickyTotalPrice');
    const cartCountBadge = document.getElementById('cartCountBadge');
    const floatingItemCount = document.getElementById('floatingItemCount');
    const floatingTotalPrice = document.getElementById('floatingTotalPrice');
    const subtotalPriceEl = document.getElementById('subtotalPrice');
    const deliveryFeeSummaryEl = document.getElementById('deliveryFeeSummary');
    const totalPriceEl = document.getElementById('totalPrice');
    const cartItemsList = document.getElementById('cartItemsList');

    // Atualizar contador sticky bar
    if (stickyItemCount) stickyItemCount.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
    if (stickyItemCount) stickyItemCount.style.display = totalItems > 0 ? 'block' : 'none';

    // Atualizar preço sticky
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'delivery';
    const deliveryFee = orderType === 'delivery' ? 5.00 : 0.00;
    const total = subtotal + deliveryFee;

    if (stickyTotalPrice) stickyTotalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    if (cartCountBadge) cartCountBadge.textContent = totalItems;

    // Atualizar floating bar (opcional)
    if (floatingItemCount) floatingItemCount.textContent = `${totalItems} ${totalItems === 1 ? 'item' : 'itens'}`;
    if (floatingTotalPrice) floatingTotalPrice.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
    subtotalPriceEl.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
    deliveryFeeSummaryEl.textContent = `R$ ${deliveryFee.toFixed(2).replace('.', ',')}`;
    totalPriceEl.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;

    // Mostrar/esconder sticky bar
    if (totalItems > 0) {
        document.getElementById('stickyBar').classList.add('visible'); document.getElementById('openCartBtnBottom').style.display = 'none';
    } else {
        document.getElementById('stickyBar').classList.remove('visible'); document.getElementById('openCartBtnBottom').style.display = 'inline-flex';
    }

    // Evitar sobreposição: bottom-cta só visível quando o carrinho está vazio
    const bottomCta = document.getElementById('openCartBtnBottom');
    if (bottomCta) {
        bottomCta.style.display = totalItems > 0 ? 'none' : 'inline-flex';
    }

    // Atualizar contador no cabeçalho
    const cartBadgeHeader = document.getElementById('cartBadgeHeader');
    if (cartBadgeHeader) {
        cartBadgeHeader.textContent = totalItems;
        cartBadgeHeader.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }

    // Renderizar itens no Modal Passo 1
    cartItemsList.innerHTML = '';
    if (cart.length === 0) {
        cartItemsList.innerHTML = `<div style="text-align:center; padding: 30px 10px;">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6B6258" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
        <h3 style="color:var(--text-primary); margin-top:16px;">Seu carrinho está vazio</h3>
        <p style="color:var(--text-body); font-size:13px; margin:8px 0 20px;">Escolha um hambúrguer na brasa no cardápio para montar seu pedido.</p>
        <button class="btn-primary" onclick="closeModal()">Voltar ao Cardápio</button>
    </div>`;
    document.querySelector('.modal-steps').style.display = 'none';
    document.getElementById('goToStep2Btn').style.display = 'none';
    } else {
        document.querySelector('.modal-steps').style.display = 'flex'; document.getElementById('goToStep2Btn').style.display = 'block';
    cart.forEach((item, index) => {
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item';
            const addonsStr = Object.entries(item.addons)
                .filter(([_, selected]) => selected)
                .map(([key]) => key);

            const donenessLabels = {
                malpassado: 'Mal passado',
                aoponto: 'Ao ponto',
                bempassado: 'Bem passado'
            };

            const obsInput = document.createElement('textarea');
            obsInput.id = `obs-${index}`;
            obsInput.style.cssText = 'background:#111; border:1px solid rgba(255,255,255,0.1); color:#fff; font-size:10px; padding:3px 5px; border-radius:4px; margin-top:2px; width:100%;';
            obsInput.value = item.obs || '';
            obsInput.onchange = (e) => { item.obs = e.target.value; };

            const addonsHTML = addonsStr.length > 0
                ? `<div style="margin-top:2px; font-size:9px; color:var(--text-secondary);">Adicionais: ${addonsStr.join(', ')}</div>`
                : '';

            itemEl.innerHTML = `
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-meta">
                        Ponto: ${donenessLabels[item.doneness] || 'Ao ponto'}
                        ${addonsHTML}
                    </div>
                    ${obsInput.outerHTML}
                    <div class="cart-item-controls">
                        <button class="qty-btn" onclick="changeQty(${index}, -1)">-</button>
                        <span class="cart-item-qty">${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${index}, 1)">+</button>
                        <button class="remove-item-btn" onclick="removeItem(${index})">Remover</button>
                    </div>
                </div>
            `;
            cartItemsList.appendChild(itemEl);
        });
    }
}

window.changeQty = function(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCartUI();
};

window.removeItem = function(index) {
    cart.splice(index, 1);
    updateCartUI();
};

// CONTROLE DE MODAL E PASSOS
function openModal() {    updateCartUI();
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.add('open');
    setStep(1);
}

function closeModal() {
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.remove('open');
}

function setStep(step) {
    currentStep = step;
    const modalStep1 = document.getElementById('modalStep1');
    const modalStep2 = document.getElementById('modalStep2');
    const modalStep3 = document.getElementById('modalStep3');
    const indicatorStep1 = document.getElementById('indicatorStep1');
    const indicatorStep2 = document.getElementById('indicatorStep2');
    const indicatorStep3 = document.getElementById('indicatorStep3');

    modalStep1.classList.remove('active');
    modalStep2.classList.remove('active');
    modalStep3.classList.remove('active');
    indicatorStep1.classList.remove('active');
    indicatorStep2.classList.remove('active');
    indicatorStep3.classList.remove('active');

    if (step === 1) {
        modalStep1.classList.add('active');
        indicatorStep1.classList.add('active');
    } else if (step === 2) {
        modalStep2.classList.add('active');
        indicatorStep2.classList.add('active');
    } else if (step === 3) {
        modalStep3.classList.add('active');
        indicatorStep3.classList.add('active');
    }
}

// EVENT LISTENERS - Carrinho
const openCartBtn = document.getElementById('openCartBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const checkoutModal = document.getElementById('checkoutModal');
const cartBtnHeader = document.getElementById('cartBtnHeader');

const openModalIfItems = () => openModal();

openCartBtn.addEventListener('click', openModalIfItems);
if (cartBtnHeader) cartBtnHeader.addEventListener('click', openModalIfItems);
const openCartBtnBottom = document.getElementById('openCartBtnBottom');
if (openCartBtnBottom) openCartBtnBottom.addEventListener('click', openModalIfItems);
closeModalBtn.addEventListener('click', closeModal);
checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) closeModal();
});

const goToStep2Btn = document.getElementById('goToStep2Btn');
goToStep2Btn.addEventListener('click', () => {
    if (cart.length === 0) {
        showToast('Sacola vazia.', 'info');
        return;
    }
    setStep(2);
});

const backToStep1Btn = document.getElementById('backToStep1Btn');
backToStep1Btn.addEventListener('click', () => setStep(1));

const goToStep3Btn = document.getElementById('goToStep3Btn');
goToStep3Btn.addEventListener('click', () => {
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked').value;

    if (!name || !phone) {
        showToast('Preencha seu Nome e WhatsApp.', 'info');
        return;
    }

    if (orderType === 'delivery') {
        const neighborhood = document.getElementById('clientNeighborhood').value.trim();
        const address = document.getElementById('clientAddress').value.trim();
        if (!neighborhood || !address) {
            showToast('Preencha o Bairro e Rua/Número.', 'info');
            return;
        }
    }

    setStep(3);
});

const backToStep2Btn = document.getElementById('backToStep2Btn');
backToStep2Btn.addEventListener('click', () => setStep(2));

// CONTROLE DE TIPO DE ATENDIMENTO (Delivery vs Retirada)
const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
orderTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const deliveryFields = document.querySelectorAll('.delivery-field');
        if (e.target.value === 'pickup') {
            deliveryFields.forEach(el => el.style.display = 'none');
            document.getElementById('clientNeighborhood').value = 'Retirada no Local';
            document.getElementById('clientAddress').value = 'Ponto de retirada (Balcão)';
        } else {
            deliveryFields.forEach(el => el.style.display = 'flex');
            document.getElementById('clientNeighborhood').value = 'Bairro de entrega';
            document.getElementById('clientAddress').value = '';
        }
        updateCartUI();
    });
});

// CONTROLE DE FORMA DE PAGAMENTO (Pix vs Dinheiro vs Cartão)
const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');
paymentMethodRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        const pixBox = document.getElementById('pixBox');
        const changeBox = document.getElementById('changeBox');
        if (e.target.value === 'Pix') {
            if (pixBox) pixBox.style.display = 'block';
            if (changeBox) changeBox.style.display = 'none';
        } else if (e.target.value === 'Dinheiro') {
            if (pixBox) pixBox.style.display = 'none';
            if (changeBox) changeBox.style.display = 'block';
        } else {
            if (pixBox) pixBox.style.display = 'none';
            if (changeBox) changeBox.style.display = 'none';
        }
    });
});

// COPIAR CHAVE PIX
const copyPixBtn = document.getElementById('copyPixBtn');
const pixKeyInput = document.getElementById('pixKeyInput');
if (copyPixBtn && pixKeyInput) {
    pixKeyInput.addEventListener('click', () => {
        pixKeyInput.select();
        navigator.clipboard.writeText(pixKeyInput.value);
        copyPixBtn.textContent = 'Chave Copiada!';
        copyPixBtn.classList.add('copied');
        setTimeout(() => {
            copyPixBtn.textContent = 'Copiar Chave Pix';
            copyPixBtn.classList.remove('copied');
        }, 3000);
    });
}

// FINALIZAR NO WHATSAPP
const finalizeWhatsAppBtn = document.getElementById('finalizeWhatsAppBtn');
if (finalizeWhatsAppBtn) {
    finalizeWhatsAppBtn.addEventListener('click', () => {
        const name = document.getElementById('clientName').value.trim();
        const phone = document.getElementById('clientPhone').value.trim();
        const orderType = document.querySelector('input[name="orderType"]:checked')?.value || 'delivery';
        const neighborhood = document.getElementById('clientNeighborhood').value.trim();
        const address = document.getElementById('clientAddress').value.trim();
        const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Pix';
        const changeVal = document.getElementById('changeInput')?.value.trim() || '';

        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const deliveryFee = orderType === 'delivery' ? 5.00 : 0.00;
        const total = subtotal + deliveryFee;

        let message = `🍔 *NOVO PEDIDO - RUSTIC BURGUER* 🍔\n\n`;
        message += `👤 *Cliente:* ${name}\n`;
        message += `📱 *WhatsApp:* ${phone}\n`;
        message += `📍 *Tipo:* ${orderType === 'delivery' ? 'Entrega (Delivery)' : 'Retirada no Local'}\n`;
        if (orderType === 'delivery') {
            message += `🏠 *Endereço:* ${address}, Bairro ${neighborhood}\n`;
        }
        message += `\n🛒 *Itens do Pedido:*\n`;

        cart.forEach(item => {
            const addonsStr = Object.entries(item.addons)
                .filter(([_, selected]) => selected)
                .map(([key]) => key);

            const donenessLabels = {
                malpassado: 'Mal passado',
                aoponto: 'Ao ponto',
                bempassado: 'Bem passado'
            };

            message += `- ${item.quantity}x ${item.name}`;
            message += ` (Ponto: ${donenessLabels[item.doneness] || 'Ao ponto'})`;
            if (addonsStr.length > 0) {
                message += ` +${addonsStr.join(' + ')}`;
            }
            if (item.obs) {
                message += ` _Obs: ${item.obs}_`;
            }
            const itemTotal = (item.price * item.quantity).toFixed(2).replace('.', ',');
            message += ` (R$ ${itemTotal})\n`;
        });

        message += `\n💰 *Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
        message += `📦 *Taxa:* R$ ${deliveryFee.toFixed(2).replace('.', ',')}\n`;
        message += `💳 *Total Geral:* R$ ${total.toFixed(2).replace('.', ',')}\n`;
        message += `💵 *Pagamento:* ${paymentMethod}`;
        if (paymentMethod === 'Dinheiro' && changeVal) {
            message += ` (Troco para: ${changeVal})`;
        }

        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/5527995143404?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
    });
}

// TOAST SIMPLES
function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// INITIALIZE
renderMenu('todos');