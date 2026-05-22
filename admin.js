document.addEventListener('DOMContentLoaded', () => {

    const defaultProducts = {
        1: { id: 1, name: "Cotton Dresses", category: "Dresses", categoryTag: "dress", price: "₹499", priceRaw: 499, rating: "4.5", image: "https://i.etsystatic.com/38875476/r/il/4a9496/5797971709/il_1080xN.5797971709_58t7.jpg", desc: "Comfortable and elegant cotton dress for daily wear." },
        2: { id: 2, name: "Lehengas", category: "Lehengas", categoryTag: "lehenga", price: "₹1,999", priceRaw: 1999, rating: "4.8", image: "https://lotuslehengacholi.com/wp-content/uploads/2024/04/simple-lehenga-choli-for-women-embroidery-work-3.jpg", desc: "Beautiful embroidery work lehenga choli." },
        3: { id: 3, name: "Kurti Sets", category: "Kurti Sets", categoryTag: "kurti-set", price: "₹799", priceRaw: 799, rating: "4.6", image: "https://i.etsystatic.com/28638677/r/il/34354e/2973865700/il_1588xN.2973865700_eidj.jpg", desc: "Premium quality kurti set with exquisite detailing." },
        4: { id: 4, name: "Silk Sarees", category: "Sarees", categoryTag: "saree", price: "₹1,499", priceRaw: 1499, rating: "4.9", image: "https://tse4.mm.bing.net/th/id/OIP.ytN0kPhEyrGdRrdVmQTtGAHaKt?pid=Api&P=0&h=180", desc: "Elegant silk saree perfect for weddings and festive occasions." },
        5: { id: 5, name: "Cotton Sarees", category: "Sarees", categoryTag: "saree", price: "₹599", priceRaw: 599, rating: "4.3", image: "https://tse2.mm.bing.net/th/id/OIP.CpsJVqfoBYsgYxM6RLSvGwHaLH?pid=Api&P=0&h=180", desc: "Lightweight breathable cotton saree for summer." },
        6: { id: 6, name: "Party Wear Dresses", category: "Dresses", categoryTag: "dress", price: "₹899", priceRaw: 899, rating: "4.7", image: "https://i.pinimg.com/originals/9c/2f/87/9c2f8790ddca65cefd0f8362d3cc9c15.jpg", desc: "Stunning party wear dress that turns heads." },
        7: { id: 7, name: "Cotton Gowns", category: "Gowns", categoryTag: "gown", price: "₹699", priceRaw: 699, rating: "4.4", image: "https://tse1.mm.bing.net/th/id/OIP.qyINoASk8FnegirTjtSNnQHaLI?pid=Api&P=0&h=180", desc: "Flowy cotton gown designed for comfort and style." },
        8: { id: 8, name: "Tops", category: "Tops", categoryTag: "tops", price: "₹299", priceRaw: 299, rating: "4.1", image: "https://m.media-amazon.com/images/I/81iLnA-RcmL._AC_UL1500_.jpg", desc: "Casual and trendy top for everyday fashion." },
        9: { id: 9, name: "Plazo Sets", category: "Plazo Sets", categoryTag: "plazo-set", price: "₹899", priceRaw: 899, rating: "4.6", image: "https://i.pinimg.com/originals/9b/a9/58/9ba9588035dd7424d4bf1e34d5645507.jpg", desc: "Stylish plazo set with intricate patterns." },
        10: { id: 10, name: "Designer Plazo Sets", category: "Plazo Sets", categoryTag: "plazo-set", price: "₹1,099", priceRaw: 1099, rating: "4.8", image: "https://tse1.mm.bing.net/th/id/OIP._2-1Hb_mxUZUU5GE1OEjGAHaLG?pid=Api&P=0&h=180", desc: "Premium designer plazo set." },
        11: { id: 11, name: "Party Wear Sarees", category: "Sarees", categoryTag: "saree", price: "₹1,299", priceRaw: 1299, rating: "4.9", image: "https://tse1.mm.bing.net/th/id/OIP.gtn169HKXaOu9hoKB17MmQHaJ4?pid=Api&P=0&h=180", desc: "Glamorous party wear saree." }
    };

    // Initialize Products in LocalStorage if not exists
    if (!localStorage.getItem('galaxia_products')) {
        localStorage.setItem('galaxia_products', JSON.stringify(defaultProducts));
    }

    const loginModal = document.getElementById('admin-login-modal');
    const dashboardContainer = document.getElementById('admin-dashboard-container');
    const loginForm = document.getElementById('admin-login-form');
    
    // Auth Check
    let isAdmin = sessionStorage.getItem('galaxia_admin') === 'true';

    if (isAdmin) {
        loginModal.style.display = 'none';
        dashboardContainer.style.display = 'grid';
        loadDashboardData();
    }

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const pwd = document.getElementById('admin-password').value;
        if (pwd === 'admin123') {
            sessionStorage.setItem('galaxia_admin', 'true');
            loginModal.style.display = 'none';
            dashboardContainer.style.display = 'grid';
            loadDashboardData();
        } else {
            alert('Incorrect password');
        }
    });

    document.getElementById('admin-logout-btn').addEventListener('click', () => {
        sessionStorage.removeItem('galaxia_admin');
        window.location.href = 'auth.html';
    });

    // Sidebar Nav
    const menuItems = document.querySelectorAll('.admin-menu li');
    const sections = document.querySelectorAll('.admin-section');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            item.classList.add('active');
            document.getElementById(item.getAttribute('data-target')).classList.add('active');
        });
    });

    // --- PRODUCT MODAL LOGIC ---
    const productModal = document.getElementById('product-modal');
    const openAddProductBtn = document.getElementById('open-add-product-modal');
    const closeProductModalBtn = document.getElementById('close-product-modal');
    const productForm = document.getElementById('product-form');
    const modalTitle = document.getElementById('product-modal-title');

    openAddProductBtn.addEventListener('click', () => {
        productForm.reset();
        document.getElementById('prod-id').value = '';
        modalTitle.innerText = "Add New Product";
        productModal.style.display = 'flex';
    });

    closeProductModalBtn.addEventListener('click', () => {
        productModal.style.display = 'none';
    });

    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const idInput = document.getElementById('prod-id').value;
        const name = document.getElementById('prod-name').value;
        const category = document.getElementById('prod-category').value;
        const tag = document.getElementById('prod-tag').value;
        const priceRaw = parseInt(document.getElementById('prod-price').value);
        const image = document.getElementById('prod-image').value;
        const desc = document.getElementById('prod-desc').value;

        let db = JSON.parse(localStorage.getItem('galaxia_products'));

        if (idInput) {
            // Edit existing
            db[idInput] = {
                ...db[idInput],
                name,
                category,
                categoryTag: tag,
                priceRaw,
                price: `₹${priceRaw}`,
                image,
                desc
            };
        } else {
            // Add new
            const newId = Date.now();
            db[newId] = {
                id: newId,
                name,
                category,
                categoryTag: tag,
                priceRaw,
                price: `₹${priceRaw}`,
                rating: "5.0",
                image,
                desc
            };
        }

        localStorage.setItem('galaxia_products', JSON.stringify(db));
        productModal.style.display = 'none';
        loadDashboardData(); // Refresh UI
    });

    window.editProduct = function(id) {
        let db = JSON.parse(localStorage.getItem('galaxia_products'));
        const p = db[id];
        if(!p) return;

        document.getElementById('prod-id').value = p.id;
        document.getElementById('prod-name').value = p.name;
        document.getElementById('prod-category').value = p.category;
        document.getElementById('prod-tag').value = p.categoryTag;
        document.getElementById('prod-price').value = p.priceRaw;
        document.getElementById('prod-image').value = p.image;
        document.getElementById('prod-desc').value = p.desc;
        
        modalTitle.innerText = "Edit Product";
        productModal.style.display = 'flex';
    };

    window.deleteProduct = function(id) {
        if(confirm("Are you sure you want to delete this product?")) {
            let db = JSON.parse(localStorage.getItem('galaxia_products'));
            delete db[id];
            localStorage.setItem('galaxia_products', JSON.stringify(db));
            loadDashboardData();
        }
    };

    window.updateOrderStatus = function(orderId, newStatus) {
        let orders = JSON.parse(localStorage.getItem('galaxia_orders')) || [];
        const index = orders.findIndex(o => o.id === orderId);
        if (index > -1) {
            orders[index].status = newStatus;
            localStorage.setItem('galaxia_orders', JSON.stringify(orders));
        }
    };

    function loadDashboardData() {
        const users = JSON.parse(localStorage.getItem('galaxia_users')) || [];
        const orders = JSON.parse(localStorage.getItem('galaxia_orders')) || [];
        const productsDB = JSON.parse(localStorage.getItem('galaxia_products')) || {};

        // Metrics
        document.getElementById('metric-users').innerText = users.length;
        document.getElementById('metric-orders').innerText = orders.length;
        document.getElementById('metric-products').innerText = Object.keys(productsDB).length;
        
        let revenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
        document.getElementById('metric-revenue').innerText = '₹' + revenue.toLocaleString();

        // Render Users
        document.getElementById('admin-users-table').innerHTML = users.map(u => `
            <tr>
                <td>${u.id}</td>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td>${u.phone}</td>
                <td>${new Date(u.createdAt).toLocaleDateString()}</td>
            </tr>
        `).join('');

        // Render Orders
        document.getElementById('admin-orders-table').innerHTML = orders.sort((a,b) => new Date(b.date) - new Date(a.date)).map(o => `
            <tr>
                <td>${o.id}</td>
                <td>${o.userId}</td>
                <td>₹${o.totalAmount}</td>
                <td>${new Date(o.date).toLocaleDateString()}</td>
                <td>
                    <select class="status-select" onchange="window.updateOrderStatus('${o.id}', this.value)">
                        <option value="Processing" ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
                        <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                        <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    </select>
                </td>
            </tr>
        `).join('');

        // Render Products
        document.getElementById('admin-products-table').innerHTML = Object.values(productsDB).map(p => `
            <tr>
                <td>${p.id}</td>
                <td><img src="${p.image}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;"></td>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>₹${p.priceRaw}</td>
                <td>
                    <button class="btn-sm" style="background:#3b82f6; color:white; border:none; border-radius:4px; cursor:pointer;" onclick="window.editProduct('${p.id}')">Edit</button>
                    <button class="btn-sm" style="background:#ef4444; color:white; border:none; border-radius:4px; cursor:pointer;" onclick="window.deleteProduct('${p.id}')">Delete</button>
                </td>
            </tr>
        `).join('');
    }
});
