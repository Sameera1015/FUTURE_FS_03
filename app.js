document.addEventListener('DOMContentLoaded', () => {

    // --- PRODUCT DATABASE ---
    const defaultProducts = {
        1: { id: 1, name: "Cotton Dresses", category: "Dresses", categoryTag: "dress", price: "₹499", priceRaw: 499, rating: "4.5", image: "https://i.etsystatic.com/38875476/r/il/4a9496/5797971709/il_1080xN.5797971709_58t7.jpg", desc: "Comfortable and elegant cotton dress for daily wear." },
        2: { id: 2, name: "Lehengas", category: "Lehengas", categoryTag: "lehenga", price: "₹1,999", priceRaw: 1999, rating: "4.8", image: "images/lehenga.png", desc: "Beautiful embroidery work lehenga choli." },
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

    if (!localStorage.getItem('galaxia_products')) {
        localStorage.setItem('galaxia_products', JSON.stringify(defaultProducts));
    }
    const productsDB = JSON.parse(localStorage.getItem('galaxia_products'));
    
    // Ensure localStorage is updated with the local image URL
    if (productsDB['2'] && productsDB['2'].image !== defaultProducts['2'].image) {
        productsDB['2'].image = defaultProducts['2'].image;
        localStorage.setItem('galaxia_products', JSON.stringify(productsDB));
    }

    // --- STATE MANAGEMENT ---
    let wishlist = JSON.parse(localStorage.getItem('galaxia_wishlist')) || [];
    let cart = JSON.parse(localStorage.getItem('galaxia_cart')) || [];
    let currentUser = JSON.parse(localStorage.getItem('galaxia_currentUser')) || null;

    // --- AUTHENTICATION UI UPDATE ---
    const userProfileBtn = document.getElementById('user-profile-btn');
    const navUserText = document.getElementById('nav-user-text');
    if (currentUser) {
        navUserText.innerText = 'Profile';
        userProfileBtn.href = 'profile.html';
    }

    // --- DYNAMIC RENDERING AND FILTERING ---
    const productGrid = document.getElementById('product-grid');
    const noResultsMsg = document.getElementById('no-results-msg');
    const activeCount = document.getElementById('active-count');
    
    // Sidebar Filter Elements
    const categoryInputs = document.querySelectorAll('input[name="cat"]');
    const priceInputs = document.querySelectorAll('input[name="price"]');
    const sortBy = document.getElementById('sort-by');
    const resetBtn = document.getElementById('reset-filters-btn');

    let currentCategory = 'all';
    let currentPriceRange = 'all';
    let currentSort = 'newest';
    let currentSearchQuery = '';

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value.trim().toLowerCase();
            renderProducts();
        });
    }

    const renderProducts = () => {
        let filteredProducts = Object.values(productsDB).filter(product => {
            // Search Filter
            if (currentSearchQuery !== '') {
                const searchStr = product.name.toLowerCase() + " " + product.category.toLowerCase();
                const queryParts = currentSearchQuery.split(' ');
                for (let part of queryParts) {
                    if (part.length > 2 && part.endsWith('s')) {
                        part = part.slice(0, -1);
                    }
                    if (!searchStr.includes(part)) return false;
                }
            }
            // Category Filter
            if (currentCategory !== 'all' && product.categoryTag !== currentCategory) {
                return false;
            }
            // Price Filter
            if (currentPriceRange !== 'all') {
                if (currentPriceRange === 'under-300' && product.priceRaw >= 300) return false;
                if (currentPriceRange === '300-500' && (product.priceRaw < 300 || product.priceRaw > 500)) return false;
                if (currentPriceRange === '500-999' && (product.priceRaw < 500 || product.priceRaw > 999)) return false;
                if (currentPriceRange === '999-1499' && (product.priceRaw < 999 || product.priceRaw > 1499)) return false;
                if (currentPriceRange === 'above-1500' && product.priceRaw <= 1499) return false;
            }
            return true;
        });

        // Sorting
        if (currentSort === 'low-high') {
            filteredProducts.sort((a, b) => a.priceRaw - b.priceRaw);
        } else if (currentSort === 'high-low') {
            filteredProducts.sort((a, b) => b.priceRaw - a.priceRaw);
        } else {
            // Newest = descending by id
            filteredProducts.sort((a, b) => b.id - a.id);
        }

        // Update UI Count
        if (activeCount) activeCount.innerText = filteredProducts.length;

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = '';
            productGrid.style.display = 'none';
            noResultsMsg.style.display = 'block';
        } else {
            productGrid.style.display = 'grid';
            noResultsMsg.style.display = 'none';
            
            productGrid.innerHTML = filteredProducts.map(product => {
                const isWishlisted = wishlist.includes(product.id) ? 'active' : '';
                
                // Create star rating string based on product rating
                const fullStars = Math.floor(parseFloat(product.rating));
                let starStr = '';
                for(let i=0; i<5; i++) {
                    starStr += i < fullStars ? '★' : '☆';
                }

                return `
                    <div class="product-card" data-category="${product.categoryTag}" data-id="${product.id}">
                        <div class="product-image-container">
                            <span class="category-tag">${product.category}</span>
                            <button class="wishlist-btn-card ${isWishlisted}" data-id="${product.id}" aria-label="Add to Wishlist">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                            <img src="${product.image}" alt="${product.name}" class="product-img">
                            <button class="quickview-btn" data-id="${product.id}">Quick View</button>
                        </div>
                        <div class="product-info">
                            <h3 class="product-name">${product.name}</h3>
                            <div class="product-rating">
                                <span class="stars">${starStr}</span>
                                <span>(${product.rating})</span>
                            </div>
                            <p class="product-price">${product.price}</p>
                            <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
                        </div>
                    </div>
                `;
            }).join('');

            // Rebind dynamically generated buttons
            bindCardEvents();
        }
    };

    // Filter Apply Logic
    const applyFilters = () => {
        productGrid.style.opacity = '0';
        productGrid.style.transform = 'translateY(15px)';
        setTimeout(() => {
            renderProducts();
            setTimeout(() => {
                productGrid.style.opacity = '1';
                productGrid.style.transform = 'translateY(0)';
            }, 50);
        }, 300);
    };

    // Event Listeners for Sidebar Filters
    if (categoryInputs.length > 0) {
        categoryInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                // Update active class on label
                document.querySelectorAll('.filter-label').forEach(label => {
                    if(label.contains(e.target)) label.classList.add('active');
                    else if(label.querySelector('input[name="cat"]')) label.classList.remove('active');
                });
                
                currentCategory = e.target.parentElement.getAttribute('data-category');
                applyFilters();
            });
        });
    }

    if (priceInputs.length > 0) {
        priceInputs.forEach(input => {
            input.addEventListener('change', (e) => {
                 document.querySelectorAll('.filter-label').forEach(label => {
                    if(label.contains(e.target)) label.classList.add('active');
                    else if(label.querySelector('input[name="price"]')) label.classList.remove('active');
                });
                
                currentPriceRange = e.target.parentElement.getAttribute('data-price');
                applyFilters();
            });
        });
    }

    if (sortBy) {
        sortBy.addEventListener('change', (e) => {
            currentSort = e.target.value;
            applyFilters();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            currentCategory = 'all';
            currentPriceRange = 'all';
            currentSort = 'newest';
            
            // Reset Radios
            categoryInputs[0].checked = true;
            priceInputs[0].checked = true;
            
            // Reset Labels
            document.querySelectorAll('.filter-label').forEach(label => label.classList.remove('active'));
            document.querySelector('[data-category="all"]').classList.add('active');
            document.querySelector('[data-price="all"]').classList.add('active');
            
            sortBy.value = 'newest';
            applyFilters();
        });
    }

    // --- CART & WISHLIST ENGINE ---
    const wishlistBadge = document.getElementById('wishlist-badge');
    const wishlistDrawerCount = document.getElementById('wishlist-drawer-count');
    const wishlistItemsContainer = document.getElementById('wishlist-drawer-items');
    const cartBadge = document.getElementById('cart-badge');
    
    const updateUIState = () => {
        // Update Wishlist
        wishlistBadge.innerText = wishlist.length;
        wishlistDrawerCount.innerText = wishlist.length;
        
        // Update Cart
        cartBadge.innerText = cart.length;

        // Sync Wishlist Buttons on Grid
        document.querySelectorAll('.wishlist-btn-card').forEach(btn => {
            const pId = parseInt(btn.getAttribute('data-id'));
            if (wishlist.includes(pId)) btn.classList.add('active');
            else btn.classList.remove('active');
        });

        // Sync Add to Cart buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            const pId = parseInt(btn.getAttribute('data-id'));
            if (cart.includes(pId)) {
                btn.innerText = "Added to Cart ✓";
                btn.style.backgroundColor = "var(--price-green)";
                btn.style.color = "white";
                btn.style.borderColor = "var(--price-green)";
            } else {
                btn.innerText = "Add to Cart";
                btn.style.backgroundColor = "";
                btn.style.color = "";
                btn.style.borderColor = "";
            }
        });

        // Sync Quickview modal if open
        const modalAddBtn = document.getElementById('modal-add-wishlist');
        if (modalAddBtn) {
            const modalPId = parseInt(modalAddBtn.getAttribute('data-id'));
            if (wishlist.includes(modalPId)) {
                modalAddBtn.innerHTML = "Remove Wishlist 💔";
            } else {
                modalAddBtn.innerHTML = "Add to Wishlist ❤️";
            }
        }

        const modalCartBtn = document.getElementById('modal-add-cart');
        if (modalCartBtn) {
            const modalPId = parseInt(modalCartBtn.getAttribute('data-id'));
            if (cart.includes(modalPId)) {
                modalCartBtn.innerHTML = "Added to Cart ✓";
            } else {
                modalCartBtn.innerHTML = "Add to Cart";
            }
        }

        // Render Drawer
        if (wishlist.length === 0) {
            wishlistItemsContainer.innerHTML = '<p style="text-align:center; margin-top:20px; color:#777;">Your wishlist is empty.</p>';
        } else {
            wishlistItemsContainer.innerHTML = '';
            wishlist.forEach(id => {
                const item = productsDB[id];
                if (!item) return;
                const html = `
                    <div class="wishlist-item">
                        <img src="${item.image}" alt="${item.name}" class="wishlist-item-img">
                        <div class="wishlist-item-details">
                            <h4>${item.name}</h4>
                            <p class="wishlist-item-price">${item.price}</p>
                            <button class="btn btn-outline remove-wishlist-item" data-id="${item.id}" style="padding:4px 8px; font-size:0.8rem; margin-top:5px;">Remove</button>
                        </div>
                    </div>
                `;
                wishlistItemsContainer.insertAdjacentHTML('beforeend', html);
            });

            document.querySelectorAll('.remove-wishlist-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    toggleWishlist(parseInt(btn.getAttribute('data-id')));
                });
            });
        }
    };

    const toggleWishlist = (id) => {
        const index = wishlist.indexOf(id);
        if (index > -1) {
            wishlist.splice(index, 1);
            showToast('Removed from Wishlist');
        } else {
            wishlist.push(id);
            showToast('Added to Wishlist ❤️', 'success');
        }
        localStorage.setItem('galaxia_wishlist', JSON.stringify(wishlist));
        updateUIState();
    };

    const toggleCart = (id) => {
        const index = cart.indexOf(id);
        if (index > -1) {
            cart.splice(index, 1);
            showToast('Removed from Cart');
        } else {
            cart.push(id);
            showToast('Added to Cart 🛒', 'success');
        }
        localStorage.setItem('galaxia_cart', JSON.stringify(cart));
        updateUIState();
    };

    // --- QUICK VIEW MODAL ---
    const quickviewModal = document.getElementById('quickview-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const closeQuickviewBtn = document.getElementById('close-quickview');

    const openQuickView = (id) => {
        const product = productsDB[id];
        if(!product) return;

        document.getElementById('modal-product-img').src = product.image;
        document.getElementById('modal-product-category').innerText = product.category;
        document.getElementById('modal-product-title').innerText = product.name;
        document.getElementById('modal-product-price').innerText = product.price;
        document.getElementById('modal-product-desc').innerText = product.desc;
        
        const modalCartBtn = document.getElementById('modal-add-cart');
        const modalWishlistBtn = document.getElementById('modal-add-wishlist');
        
        modalCartBtn.setAttribute('data-id', id);
        modalWishlistBtn.setAttribute('data-id', id);

        quickviewModal.classList.add('open');
        modalOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        
        updateUIState();
    };

    const closeQuickView = () => {
        quickviewModal.classList.remove('open');
        modalOverlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    if(closeQuickviewBtn) closeQuickviewBtn.addEventListener('click', closeQuickView);
    if(modalOverlay) modalOverlay.addEventListener('click', closeQuickView);

    // Bind Button Events
    const bindCardEvents = () => {
        document.querySelectorAll('.wishlist-btn-card').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleWishlist(parseInt(btn.getAttribute('data-id')));
            });
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleCart(parseInt(btn.getAttribute('data-id')));
            });
        });

        document.querySelectorAll('.quickview-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                openQuickView(parseInt(btn.getAttribute('data-id')));
            });
        });
    };

    // Modal Buttons Listeners
    const modalAddCartBtn = document.getElementById('modal-add-cart');
    if(modalAddCartBtn) {
        modalAddCartBtn.addEventListener('click', () => {
            const id = parseInt(modalAddCartBtn.getAttribute('data-id'));
            toggleCart(id);
        });
    }

    const modalAddWishlistBtn = document.getElementById('modal-add-wishlist');
    if(modalAddWishlistBtn) {
        modalAddWishlistBtn.addEventListener('click', () => {
            const id = parseInt(modalAddWishlistBtn.getAttribute('data-id'));
            toggleWishlist(id);
        });
    }

    // --- WISHLIST AND CART DRAWER TOGGLES ---
    const wishlistDrawer = document.getElementById('wishlist-drawer');
    const drawerOverlay = document.getElementById('drawer-overlay');
    
    // Wishlist Toggles
    const toggleWishlistDrawer = document.getElementById('wishlist-toggle');
    const closeWishlistDrawer = document.getElementById('close-wishlist');

    // Cart Toggles
    const toggleCartDrawer = document.getElementById('cart-toggle');

    const openDrawer = (drawerElement) => {
        // Close any other open drawers first
        wishlistDrawer.classList.remove('open');
        
        drawerElement.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    // Checkout Modal Elements
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckoutBtn = document.getElementById('close-checkout');
    const checkoutItemsContainer = document.getElementById('checkout-items');
    const checkoutTotal = document.getElementById('checkout-total');
    const checkoutForm = document.getElementById('checkout-form');

    const openCheckout = () => {
        if (!currentUser) {
            showToast('Please login to place an order!', 'error');
            setTimeout(() => {
                window.location.href = 'auth.html';
            }, 1500);
            return;
        }

        // Calculate Total and Items
        checkoutItemsContainer.innerHTML = '';
        let total = 0;
        
        cart.forEach(id => {
            const item = productsDB[id];
            if(item) {
                total += item.priceRaw;
                checkoutItemsContainer.innerHTML += `
                    <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                        <span>${item.name}</span>
                        <span style="font-weight:600;">₹${item.priceRaw}</span>
                    </div>
                `;
            }
        });
        
        checkoutTotal.innerText = `₹${total}`;
        
        checkoutModal.classList.add('open');
        drawerOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeDrawers = () => {
        wishlistDrawer.classList.remove('open');
        checkoutModal.classList.remove('open');
        drawerOverlay.classList.remove('open');
        document.body.style.overflow = '';
    };

    if(toggleWishlistDrawer) toggleWishlistDrawer.addEventListener('click', () => openDrawer(wishlistDrawer));
    if(closeWishlistDrawer) closeWishlistDrawer.addEventListener('click', closeDrawers);
    if(closeCheckoutBtn) closeCheckoutBtn.addEventListener('click', closeDrawers);
    if(drawerOverlay) drawerOverlay.addEventListener('click', closeDrawers);

    // Cart Button opens Checkout Modal
    if (toggleCartDrawer) {
        toggleCartDrawer.addEventListener('click', () => {
            if (cart.length === 0) {
                showToast('Your Cart is empty. Add some beautiful dresses!', 'default');
            } else {
                openCheckout();
            }
        });
    }

    // Handle Checkout Form Submit
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault(); // prevent reload
            
            // Generate Order Object
            const name = document.getElementById('checkout-name').value;
            const address = document.getElementById('checkout-address').value;
            const payment = document.getElementById('checkout-payment').value;
            
            let total = 0;
            const orderItems = cart.map(id => {
                total += productsDB[id].priceRaw;
                return productsDB[id];
            });

            const newOrder = {
                id: 'ORD' + Date.now(),
                userId: currentUser.id, // Only happens if logged in
                items: orderItems,
                totalAmount: total,
                shippingAddress: address,
                paymentMethod: payment,
                status: 'Processing',
                date: new Date().toISOString()
            };

            let orders = JSON.parse(localStorage.getItem('galaxia_orders')) || [];
            orders.push(newOrder);
            localStorage.setItem('galaxia_orders', JSON.stringify(orders));

            // Clear cart
            cart = [];
            localStorage.setItem('galaxia_cart', JSON.stringify(cart));
            updateUIState();
            
            // Close modal
            closeDrawers();
            
            // Show Success message
            showToast('Order confirmed! Your fashion items are on the way! 🎉', 'success');
            checkoutForm.reset();
        });
    }

    // --- TOAST NOTIFICATIONS ---
    const toastContainer = document.getElementById('toast-container');
    const showToast = (message, type = 'default') => {
        const toast = document.createElement('div');
        toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
        toast.innerHTML = `<span>${message}</span>`;
        
        toastContainer.appendChild(toast);
        
        // Setup fade in
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateY(0)';
        }, 10);

        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // --- MOBILE MENU TOGGLE ---
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.getElementById('nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Initial Bootstrap
    if (productGrid) {
        if (!Array.isArray(cart)) cart = [];
        if (!Array.isArray(wishlist)) wishlist = [];
        renderProducts();
        updateUIState();
    }
});
