document.addEventListener('DOMContentLoaded', () => {
    
    // Auth Check
    let currentUser = JSON.parse(localStorage.getItem('galaxia_currentUser'));
    if (!currentUser) {
        window.location.href = 'auth.html';
        return;
    }

    // UI Elements
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const profilePhone = document.getElementById('profile-phone');
    const profileForm = document.getElementById('profile-form');
    const logoutBtn = document.getElementById('logout-btn');
    const ordersContainer = document.getElementById('orders-container');
    const toast = document.getElementById('toast');

    function showToast(message, type = 'success') {
        toast.textContent = message;
        toast.className = `toast show ${type}`;
        setTimeout(() => {
            toast.className = toast.className.replace('show', '');
        }, 3000);
    }

    // Populate Details
    profileName.value = currentUser.name;
    profileEmail.value = currentUser.email;
    profilePhone.value = currentUser.phone || '';

    // Update Details Logic
    profileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        currentUser.name = profileName.value;
        currentUser.phone = profilePhone.value;
        
        // Update session
        localStorage.setItem('galaxia_currentUser', JSON.stringify(currentUser));
        
        // Update users array
        let users = JSON.parse(localStorage.getItem('galaxia_users')) || [];
        const index = users.findIndex(u => u.email === currentUser.email);
        if(index > -1) {
            users[index] = currentUser;
            localStorage.setItem('galaxia_users', JSON.stringify(users));
        }

        showToast('Profile updated successfully!');
    });

    // Logout Logic
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('galaxia_currentUser');
        window.location.href = 'index.html';
    });

    // Tab Navigation
    const menuItems = document.querySelectorAll('.profile-menu li');
    const sections = document.querySelectorAll('.profile-section');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            item.classList.add('active');
            document.getElementById(item.getAttribute('data-target')).classList.add('active');
        });
    });

    // Load Orders
    const loadOrders = () => {
        const allOrders = JSON.parse(localStorage.getItem('galaxia_orders')) || [];
        const userOrders = allOrders.filter(o => o.userId === currentUser.id);

        if (userOrders.length === 0) {
            ordersContainer.innerHTML = '<p>You have no past orders.</p>';
            return;
        }

        ordersContainer.innerHTML = userOrders.sort((a,b) => new Date(b.date) - new Date(a.date)).map(order => `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <strong>Order ID:</strong> ${order.id}<br>
                        <small>${new Date(order.date).toLocaleDateString()}</small>
                    </div>
                    <div class="order-status">${order.status}</div>
                </div>
                <div>
                    ${order.items.map(item => `
                        <div style="display:flex; align-items:center; margin-bottom:10px;">
                            <img src="${item.image}" alt="${item.name}" style="width:50px; height:50px; object-fit:cover; border-radius:4px; margin-right:10px;">
                            <div style="flex:1;">
                                <h4 style="margin:0; font-size:14px;">${item.name}</h4>
                                <span style="font-size:12px; color:gray;">${item.category}</span>
                            </div>
                            <div style="font-weight:600;">₹${item.priceRaw}</div>
                        </div>
                    `).join('')}
                </div>
                <div style="border-top: 1px solid #eee; margin-top:10px; padding-top:10px; text-align:right;">
                    <strong>Total Paid: ₹${order.totalAmount}</strong> <br>
                    <small>Payment: ${order.paymentMethod.toUpperCase()}</small>
                </div>
            </div>
        `).join('');
    };

    loadOrders();
});
