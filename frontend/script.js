document.addEventListener('DOMContentLoaded', () => {
    // --- Mock Data ---
    const mockProducts = [
      { "id": 1, "name": "Balón de Fútbol", "price": 25.00, "image": "https://via.placeholder.com/150/0000FF/808080?Text=Balon", "stock": 50 },
      { "id": 2, "name": "Camiseta de Entrenamiento", "price": 35.00, "image": "https://via.placeholder.com/150/FF0000/FFFFFF?Text=Camiseta", "stock": 100 },
      { "id": 3, "name": "Canilleras", "price": 15.00, "image": "https://via.placeholder.com/150/008000/FFFFFF?Text=Canilleras", "stock": 75 },
      { "id": 4, "name": "Guantes de Portero", "price": 40.00, "image": "https://via.placeholder.com/150/FFFF00/000000?Text=Guantes", "stock": 30 },
      { "id": 5, "name": "Shorts de Fútbol", "price": 20.00, "image": "https://via.placeholder.com/150/800080/FFFFFF?Text=Shorts", "stock": 120 },
      { "id": 6, "name": "Zapatos de Fútbol", "price": 80.00, "image": "https://via.placeholder.com/150/000000/FFFFFF?Text=Zapatos", "stock": 40 }
    ];

    const mockUsers = {
        'adm': { password: '123456789', role: 'admin' },
        'kenia': { password: '123456', role: 'employee' }
    };

    // --- Application State ---
    let currentUser = null;

    // --- DOM Elements ---
    const headerTitle = document.getElementById('header-title');
    const views = {
        login: document.getElementById('login-container'),
        inventory: document.getElementById('inventory-container'),
        addProduct: document.getElementById('add-product-container'),
        reports: document.getElementById('reports-container')
    };
    const mainNav = document.getElementById('main-nav');
    const productGrid = document.getElementById('product-grid');
    const searchBar = document.getElementById('search-bar');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    const adminControls = document.getElementById('admin-controls');
    const loginError = document.getElementById('login-error');

    // Admin Nav Buttons
    const addProductNavBtn = document.getElementById('add-product-nav-btn');
    const viewReportsNavBtn = document.getElementById('view-reports-nav-btn');
    const cancelAddProductBtn = document.getElementById('cancel-add-product-btn');
    const backToInventoryBtn = document.getElementById('back-to-inventory-btn');


    // --- View & UI Management ---
    function showView(viewId, title) {
        Object.values(views).forEach(view => view.classList.add('hidden'));
        if (views[viewId]) {
            views[viewId].classList.remove('hidden');
        }
        headerTitle.textContent = title;
    }

    function updateUIForUser() {
        if (currentUser) {
            mainNav.classList.remove('hidden');
            if (currentUser.role === 'admin') {
                adminControls.classList.remove('hidden');
            } else {
                adminControls.classList.add('hidden');
            }
        } else {
            mainNav.classList.add('hidden');
            adminControls.classList.add('hidden');
        }
    }

    // --- Product Rendering ---
    function renderProducts(products) {
        productGrid.innerHTML = '';
        const sortedProducts = [...products].sort((a, b) => a.name.localeCompare(b.name));
        if (sortedProducts.length === 0) {
            productGrid.innerHTML = '<p>No se encontraron productos.</p>';
            return;
        }
        sortedProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">$${product.price.toFixed(2)}</p>
                <button class="sell-btn" data-id="${product.id}">Vender</button>
            `;
            productGrid.appendChild(card);
        });
    }

    // --- Event Listeners ---
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.email.value;
        const password = loginForm.password.value;
        const user = mockUsers[email];

        if (user && user.password === password) {
            currentUser = user;
            loginError.textContent = '';
            updateUIForUser();
            showView('inventory', 'Inventario');
            renderProducts(mockProducts);
        } else {
            currentUser = null;
            loginError.textContent = 'Usuario o contraseña incorrectos.';
            updateUIForUser();
        }
    });

    logoutBtn.addEventListener('click', () => {
        currentUser = null;
        loginForm.reset();
        updateUIForUser();
        showView('login', 'Iniciar Sesión');
        productGrid.innerHTML = '';
        searchBar.value = '';
    });

    searchBar.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredProducts = mockProducts.filter(product =>
            product.name.toLowerCase().includes(searchTerm)
        );
        renderProducts(filteredProducts);
    });

    // Admin navigation
    addProductNavBtn.addEventListener('click', () => showView('addProduct', 'Añadir Producto'));
    viewReportsNavBtn.addEventListener('click', () => showView('reports', 'Informe de Ventas'));
    cancelAddProductBtn.addEventListener('click', () => showView('inventory', 'Inventario'));
    backToInventoryBtn.addEventListener('click', () => showView('inventory', 'Inventario'));


    // --- Initial State ---
    showView('login', 'Iniciar Sesión');
    updateUIForUser();
});
