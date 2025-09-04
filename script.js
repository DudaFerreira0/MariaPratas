// Dados dos produtos (serão movidos para dados.json depois)
const products = [
    {
        id: 1,
        name: "Colar de Pérolas",
        description: "Elegante colar de pérolas naturais com fecho em ouro 18k.",
        price: "R$ 299,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Pérolas naturais e ouro 18k",
            "Comprimento: 45 cm",
            "Fecho: Safety clasp",
            "Garantia: 12 meses",
            "Entrega: 5 dias úteis"
        ]
    },
    {
        id: 2,
        name: "Brincos de Diamante",
        description: "Brincos em prata 925 com diamantes naturais.",
        price: "R$ 199,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Prata 925 e diamantes naturais",
            "Tamanho: 1,2 cm",
            "Peso: 2,3 gramas",
            "Garantia: 12 meses",
            "Entrega: 3 dias úteis"
        ]
    },
    {
        id: 3,
        name: "Anel Solitário",
        description: "Anel em ouro amarelo 18k com pedra central destacada.",
        price: "R$ 399,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Ouro 18k",
            "Pedra: Zircônia branca",
            "Tamanho: Ajustável",
            "Garantia: 12 meses",
            "Entrega: 7 dias úteis"
        ]
    },
    {
        id: 4,
        name: "Pulseira Tennis",
        description: "Pulseira em ouro branco com pedras cravadas.",
        price: "R$ 259,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Ouro branco 18k",
            "Comprimento: 18 cm",
            "Tipo de fecho: Fivela",
            "Garantia: 12 meses",
            "Entrega: 5 dias úteis"
        ]
    },
    {
        id: 5,
        name: "Conjunto Ametista",
        description: "Conjunto de colar e brincos com ametista e prata.",
        price: "R$ 349,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Prata 925 e ametista natural",
            "Conteúdo: Colar + Brincos",
            "Garantia: 12 meses",
            "Embalagem: Presenteável",
            "Entrega: 4 dias úteis"
        ]
    },
    {
        id: 6,
        name: "Argolas Douradas",
        description: "Argolas em ouro amarelo 18k com design moderno.",
        price: "R$ 149,90",
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
        details: [
            "Material: Ouro amarelo 18k",
            "Diâmetro: 3 cm",
            "Peso: 4,2 gramas",
            "Garantia: 12 meses",
            "Entrega: 3 dias úteis"
        ]
    }
];

// Carregar produtos
document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.getElementById('productsGrid');
    
    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card fade-in';
        productCard.style.animationDelay = `${0.3 + index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span class="product-price">${product.price}</span>
                <button class="btn" onclick="openProductModal(${product.id})">Detalhes</button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
    
    // Menu mobile
    const mobileMenu = document.getElementById('mobileMenu');
    const navMenu = document.getElementById('navMenu');
    
    mobileMenu.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });
    
    // Animação de scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.about-content, .contact-content').forEach(el => {
        observer.observe(el);
    });
});

// Função para voltar ao topo
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}