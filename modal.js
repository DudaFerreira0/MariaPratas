// Função para abrir o modal com os detalhes do produto
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Preencher o modal com as informações do produto
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalImage').src = product.image;
    document.getElementById('modalImage').alt = product.name;
    document.getElementById('modalPrice').textContent = product.price;
    document.getElementById('modalDescription').textContent = product.description;
    
    // Preencher os detalhes do produto
    const detailsList = document.getElementById('modalDetails');
    detailsList.innerHTML = '';
    product.details.forEach(detail => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-check-circle"></i> ${detail}`;
        detailsList.appendChild(li);
    });
    
    // Configurar o link do WhatsApp
    const whatsappLink = document.getElementById('whatsappLink');
    const message = `Olá! Gostaria de comprar o produto: ${product.name} - ${product.price}`;
    whatsappLink.href = `https://wa.me/5531997595515?text=${encodeURIComponent(message)}`;
    
    // Exibir o modal
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Impede scroll da página principal
}

// Função para fechar o modal
function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto'; // Restaura scroll da página principal
}

// Adicionar event listeners para fechar o modal
document.addEventListener('DOMContentLoaded', function() {
    // Fechar modal ao clicar no botão de fechar
    document.getElementById('closeModal').addEventListener('click', closeProductModal);
    document.getElementById('closeModalBtn').addEventListener('click', closeProductModal);
    
    // Fechar modal ao clicar fora do conteúdo
    document.getElementById('productModal').addEventListener('click', function(e) {
        if (e.target === this) closeProductModal();
    });
    
    // Fechar modal com a tecla ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closeProductModal();
    });
});