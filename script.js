document.addEventListener('DOMContentLoaded', () => {
    const wrapper = document.querySelector('.cat-slider-wrapper');
    const items = document.querySelectorAll('.cat-item');

    if (!wrapper || items.length === 0) return;

    let currentIndex = 0;
    let autoSlideInterval;

    function updateSlider() {
        const itemWidth = items[0].getBoundingClientRect().width;
        const offset = -(currentIndex * itemWidth);
        wrapper.style.transform = `translateX(${offset}px)`;
    }

    function getItemsVisible() {
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1200) return 2;
        return 3;
    }

    function moveNext() {
        const visibleCount = getItemsVisible();
        if (currentIndex < items.length - visibleCount) {
            currentIndex++;
        } else {
            currentIndex = 0; // Loop back to start
        }
        updateSlider();
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideInterval = setInterval(moveNext, 3000);
    }

    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
        }
    }

    // Pause on hover
    wrapper.addEventListener('mouseenter', stopAutoSlide);
    wrapper.addEventListener('mouseleave', startAutoSlide);

    window.addEventListener('resize', () => {
        const visibleCount = getItemsVisible();
        if (currentIndex > items.length - visibleCount) {
            currentIndex = Math.max(0, items.length - visibleCount);
        }
        updateSlider();
    });

    // Initial start
    startAutoSlide();
});

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Feature icons flip on click
    document.querySelectorAll('.feature-box i').forEach(icon => {
        icon.addEventListener('click', () => {
            icon.classList.toggle('flipped');
        });
    });

    // New Jewelrys Countdown Timers
    // Set target date (e.g., 30 days from now)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 30);
    targetDate.setHours(targetDate.getHours() + 6);
    targetDate.setMinutes(targetDate.getMinutes() + 53);

    function updateAllTimers() {
        const now = new Date().getTime();
        const distance = targetDate.getTime() - now;

        if (distance < 0) return;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        // Update all 8 timers (4 in New Jewelrys, 4 in Trending Products)
        for (let i = 1; i <= 8; i++) {
            const dayEl = document.getElementById(`timer${i}-day`);
            const hrsEl = document.getElementById(`timer${i}-hrs`);
            const minEl = document.getElementById(`timer${i}-min`);
            const secEl = document.getElementById(`timer${i}-sec`);

            if (dayEl) dayEl.innerText = days;
            if (hrsEl) hrsEl.innerText = hours.toString().padStart(2, '0');
            if (minEl) minEl.innerText = minutes.toString().padStart(2, '0');
            if (secEl) secEl.innerText = seconds.toString().padStart(2, '0');
        }
    }

    // Run every second
    setInterval(updateAllTimers, 1000);
    updateAllTimers(); // Initial run

    // --- ENHANCED WISHLIST LOGIC (Persistent & Dynamic) ---
    const wishlistCountEls = document.querySelectorAll('#wishlist-count');
    let wishlist = JSON.parse(localStorage.getItem('jelwo_wishlist')) || [];

    function updateWishlistUI() {
        wishlistCountEls.forEach(el => {
            el.innerText = `(${wishlist.length})`;
        });

        // Sync heart icons on Home page
        document.querySelectorAll('.wishlist-icon').forEach(icon => {
            const id = icon.getAttribute('data-product-id');
            const heart = icon.querySelector('i');
            const isActive = wishlist.find(item => item.id === id);

            if (isActive) {
                icon.classList.add('active');
                heart.classList.replace('fa-regular', 'fa-solid');
            } else {
                icon.classList.remove('active');
                heart.classList.replace('fa-solid', 'fa-regular');
            }
        });

        // Render wishlist page if container exists
        const wishlistContainer = document.getElementById('wishlistContainer');
        if (wishlistContainer) renderWishlistPage();
    }

    function toggleWishlist(product) {
        const index = wishlist.findIndex(item => item.id === product.id);
        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(product);
        }
        localStorage.setItem('jelwo_wishlist', JSON.stringify(wishlist));
        updateWishlistUI();

        // Sync Mobile Navigation Badge (Bottom only)
        const bottomBadge = document.getElementById('wishlist-count-bottom');
        if (bottomBadge) bottomBadge.innerText = wishlist.length;
    }

    // --- DYNAMIC MOBILE NAVIGATION INJECTION ---
    function injectMobileNav() {
        // 1. Inject Mobile Logo into Main Navbar (if not already there)
        const mainNavContainer = document.querySelector('.main-navbar .container');
        if (mainNavContainer && !document.querySelector('.mobile-logo-injected')) {
            const logoA = document.createElement('a');
            logoA.className = 'mobile-logo-injected d-lg-none';
            logoA.href = 'index.html';
            logoA.innerHTML = `<img src="https://jelwo.myshopify.com/cdn/shop/files/jewelry-4-logo.png?v=1744805986&width=500" alt="JELWO logo">`;
            
            // Reorder toggler and bag to accommodate centered logo
            const toggler = mainNavContainer.querySelector('.navbar-toggler');
            const bag = mainNavContainer.querySelector('.d-lg-none.ms-auto');
            
            if (toggler) toggler.style.order = '1';
            logoA.style.order = '2';
            if (bag) bag.style.order = '3';
            
            mainNavContainer.appendChild(logoA);
        }

        // 2. Inject Bottom Navigation Bar (if not already there)
        if (!document.querySelector('.mobile-bottom-nav')) {
            const bottomNav = document.createElement('div');
            bottomNav.className = 'mobile-bottom-nav';
            
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            
            bottomNav.innerHTML = `
                <a href="index.html" class="bottom-nav-item ${currentPage === 'index.html' ? 'active' : ''}">
                    <i class="fa-solid fa-house"></i>
                    <span>Home</span>
                </a>
                <a href="#" class="bottom-nav-item">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <span>Search</span>
                </a>
                <a href="products.html" class="bottom-nav-item ${currentPage.includes('products') ? 'active' : ''}">
                    <i class="fa-solid fa-border-all"></i>
                    <span>Shop</span>
                </a>
                <a href="wishlist.html" class="bottom-nav-item ${currentPage === 'wishlist.html' ? 'active' : ''}">
                    <i class="fa-regular fa-heart"></i>
                    <span class="nav-badge" id="wishlist-count-bottom">0</span>
                    <span>Wishlist</span>
                </a>
                <a href="#" class="bottom-nav-item">
                    <i class="fa-regular fa-user"></i>
                    <span>Account</span>
                </a>
            `;
            document.body.appendChild(bottomNav);
            
            // Initial sync for wishlist badge
            const bottomWishlistBadge = document.getElementById('wishlist-count-bottom');
            if (bottomWishlistBadge) {
                bottomWishlistBadge.innerText = wishlist.length;
            }
        }

        // 3. Inject Menu Header (MENU) into Navbar Collapse
        const navCollapse = document.getElementById('navbarMenu');
        if (navCollapse && !document.querySelector('.mobile-menu-header')) {
            const menuHeader = document.createElement('div');
            menuHeader.className = 'mobile-menu-header d-lg-none';
            menuHeader.innerHTML = `<span>MENU</span>`;
            navCollapse.prepend(menuHeader);
        }

        // 4. Force Toggle logic for the Hamburger Button
        const toggler = document.querySelector('.navbar-toggler');
        if (toggler && navCollapse) {
            toggler.removeAttribute('data-bs-toggle');
            toggler.removeAttribute('data-bs-target');
            toggler.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                const target = document.getElementById('navbarMenu');
                const bsCollapse = bootstrap.Collapse.getInstance(target) || new bootstrap.Collapse(target, { toggle: false });
                if (target.classList.contains('show')) {
                    bsCollapse.hide();
                } else {
                    bsCollapse.show();
                }
            });
        }
    }

    if (window.innerWidth <= 991) {
        injectMobileNav();
    }

    // Attach listener to all wishlist icons (Home and elsewhere)
    document.addEventListener('click', (e) => {
        const icon = e.target.closest('.wishlist-icon');
        if (icon) {
            e.preventDefault();
            const product = {
                id: icon.getAttribute('data-product-id'),
                title: icon.getAttribute('data-title'),
                price: icon.getAttribute('data-price'),
                img: icon.getAttribute('data-img'),
                category: icon.getAttribute('data-category') || 'JEWELRY'
            };
            toggleWishlist(product);
        }
    });

    function renderWishlistPage() {
        const container = document.getElementById('wishlistContainer');
        const emptyMsg = document.getElementById('emptyWishlistMsg');
        if (!container) return;

        if (wishlist.length === 0) {
            container.innerHTML = '';
            container.appendChild(emptyMsg);
            emptyMsg.style.display = 'block';
            return;
        }

        emptyMsg.style.display = 'none';
        container.innerHTML = '';

        wishlist.forEach(item => {
            const itemHTML = `
                <div class="col-lg-3 col-md-4 col-6">
                    <div class="product-card">
                        <div class="product-image-container">
                            <div class="product-image">
                                <img src="${item.img}" alt="${item.title}">
                            </div>
                            <div class="product-overlay">
                                <div class="overlay-icons">
                                    <div class="wishlist-icon active" data-product-id="${item.id}" 
                                         data-title="${item.title}" data-price="${item.price}" 
                                         data-img="${item.img}" data-category="${item.category}">
                                        <i class="fa-solid fa-heart"></i>
                                    </div>
                                    <div class="quickview-icon"><i class="fa-regular fa-eye"></i></div>
                                </div>
                            </div>
                        </div>
                        <div class="product-footer-wrapper">
                            <div class="product-info text-center">
                                <p class="category">${item.category}</p>
                                <h6>${item.title}</h6>
                                <div class="price">
                                    <span class="new-price">${item.price}</span>
                                </div>
                            </div>
                            <div class="product-interaction">
                                <div class="interaction-row">
                                    <select class="form-select material-select">
                                        <option>Gold</option>
                                        <option>Silver</option>
                                    </select>
                                    <div class="quantity-picker">
                                        <button class="qty-btn minus">-</button>
                                        <input type="number" value="1" min="1" class="qty-input">
                                        <button class="qty-btn plus">+</button>
                                    </div>
                                </div>
                                <button class="add-to-cart-btn">ADD TO CART</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', itemHTML);
        });

        // Add to Cart from Wishlist
        container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.product-card');
                const title = card.querySelector('h6').innerText;
                const price = card.querySelector('.new-price').innerText;
                const img = card.querySelector('.product-image img').src;
                const option = card.querySelector('.material-select').value;
                const qty = card.querySelector('.qty-input').value;

                if (typeof addToCart === 'function') {
                    addToCart({
                        id: title,
                        title: title,
                        price: price,
                        img: img,
                        options: { "Material": option },
                        qty: qty
                    });
                }
            });
        });

        // Qty picker for wishlist items
        container.querySelectorAll('.quantity-picker').forEach(picker => {
            const minus = picker.querySelector('.minus');
            const plus = picker.querySelector('.plus');
            const input = picker.querySelector('.qty-input');

            minus.onclick = () => { if (input.value > 1) input.value--; };
            plus.onclick = () => { input.value++; };
        });
    }

    // Initial Sync
    updateWishlistUI();

    // Standard Quantity Picker (for Home Page)
    document.querySelectorAll('.quantity-picker').forEach(picker => {
        const minusBtn = picker.querySelector('.minus');
        const plusBtn = picker.querySelector('.plus');
        const input = picker.querySelector('.qty-input');

        minusBtn.addEventListener('click', () => {
            let val = parseInt(input.value);
            if (val > 1) input.value = val - 1;
        });

        plusBtn.addEventListener('click', () => {
            let val = parseInt(input.value);
            input.value = val + 1;
        });
    });


    // --- SIDE CART DRAWER LOGIC ---
    const sideCart = document.getElementById('sideCart');
    const sideCartOverlay = document.getElementById('sideCartOverlay');
    const closeSideCart = document.getElementById('closeSideCart');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartSubtotal = document.getElementById('cartSubtotal');

    function openCart() {
        if (sideCart) sideCart.classList.add('active');
        if (sideCartOverlay) sideCartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        if (sideCart) sideCart.classList.remove('active');
        if (sideCartOverlay) sideCartOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (closeSideCart) closeSideCart.addEventListener('click', closeCart);
    if (sideCartOverlay) sideCartOverlay.addEventListener('click', closeCart);

    // --- PERSISTENT CART LOGIC ---
    const cartCountEls = document.querySelectorAll('#cart-count');
    let cart = JSON.parse(localStorage.getItem('jelwo_cart')) || [];

    function saveCart() {
        localStorage.setItem('jelwo_cart', JSON.stringify(cart));
        updateCartCount();
        if (document.getElementById('cart-items-body')) renderCartPage();
        renderSideCart();
    }

    function updateCartCount() {
        const totalQty = cart.reduce((sum, item) => sum + parseInt(item.qty), 0);
        const totalPrice = cart.reduce((sum, item) => {
            const priceStr = String(item.price || "0");
            const priceMatch = priceStr.match(/(\d+(\.\d+)?)/);
            const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
            return sum + (price * parseInt(item.qty));
        }, 0);

        cartCountEls.forEach(el => el.innerText = `(${totalQty})`);

        // Update header subtotal display - target ALL instances
        document.querySelectorAll('#cart-total').forEach(el => {
            el.innerText = `₹ ${totalPrice.toFixed(2)}`;
        });
    }

    function addToCart(product) {
        // Find existing item with same ID and SAME OPTION(S)
        const existingIndex = cart.findIndex(item =>
            item.id === product.id &&
            JSON.stringify(item.options) === JSON.stringify(product.options)
        );

        if (existingIndex > -1) {
            cart[existingIndex].qty = parseInt(cart[existingIndex].qty) + parseInt(product.qty);
        } else {
            cart.push(product);
        }
        saveCart();
        openCart();
    }

    function renderSideCart() {
        if (!cartItemsList) return;

        if (cart.length === 0) {
            cartItemsList.innerHTML = '<div class="text-center py-5 empty-cart-msg"><p>Your cart is empty</p></div>';
            updateCartTotalDisplay(0);
            return;
        }

        cartItemsList.innerHTML = cart.map((item, index) => {
            const optionsStr = item.options ? Object.entries(item.options).map(([k, v]) => `${k}: ${v}`).join(', ') : '';
            return `
                <div class="cart-item" data-index="${index}">
                    <div class="cart-item-img">
                        <img src="${item.img}" alt="" class="img-fluid">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-title">${item.title}</div>
                        <div class="cart-item-price">${item.price}</div>
                        <div class="cart-item-meta">${optionsStr}</div>
                        <div class="cart-item-qty-row">
                            <div class="cart-qty-picker">
                                <button class="cart-qty-btn cart-minus" type="button">-</button>
                                <input type="number" value="${item.qty}" min="1" class="cart-qty-input" readonly>
                                <button class="cart-qty-btn cart-plus" type="button">+</button>
                            </div>
                            <span class="remove-item"><i class="fa-regular fa-trash-can"></i></span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const total = cart.reduce((sum, item) => {
            const priceStr = String(item.price || "0");
            const priceMatch = priceStr.match(/(\d+(\.\d+)?)/);
            const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
            return sum + (price * item.qty);
        }, 0);

        updateCartTotalDisplay(total);
    }

    function updateCartTotalDisplay(total) {
        if (cartSubtotal) cartSubtotal.innerText = `₹ ${total.toFixed(2)}`;

        const shippingMsg = document.querySelector('.shipping-msg');
        const sideProgressBar = document.querySelector('.side-cart .progress-bar');
        const mainProgressBar = document.querySelector('.progress-fill');
        const truckIcon = document.querySelector('.truck-icon');

        const shippingGoal = 100.00;
        const progress = Math.min((total / shippingGoal) * 100, 100);

        if (shippingMsg) {
            if (total >= shippingGoal) {
                shippingMsg.innerText = "CONGRATULATIONS , YOU'VE GOT FREE SHIPPING!";
            } else {
                const diff = shippingGoal - total;
                shippingMsg.innerText = `SPEND ₹ ${diff.toFixed(2)} MORE AND GET FREE SHIPPING!`;
            }
        }

        if (sideProgressBar) sideProgressBar.style.width = `${progress}%`;
        if (mainProgressBar) mainProgressBar.style.width = `${progress}%`;
        if (truckIcon) truckIcon.style.left = `${progress}%`;
    }

    function renderCartPage() {
        const body = document.getElementById('cart-items-body');
        const pageSubtotal = document.getElementById('cart-subtotal');
        if (!body) return;

        if (cart.length === 0) {
            body.innerHTML = '<tr><td colspan="3" class="text-center py-5">Your cart is currently empty.</td></tr>';
            if (pageSubtotal) pageSubtotal.innerText = '₹ 0.00';
            updateCartTotalDisplay(0);
            return;
        }

        body.innerHTML = cart.map((item, index) => {
            const priceStr = String(item.price || "0");
            const priceMatch = priceStr.match(/(\d+(\.\d+)?)/);
            const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
            const lineTotal = price * item.qty;
            const optionsHTML = item.options ? Object.entries(item.options).map(([k, v]) => `<p class="cart-item-variant mb-0 small text-muted">${k}: ${v}</p>`).join('') : '';

            return `
                <tr data-index="${index}">
                    <td>
                        <div class="d-flex align-items-center">
                            <img src="${item.img}" class="cart-item-img rounded me-3" style="width: 80px; height: 80px; object-fit: contain;">
                            <div>
                                <a href="#" class="cart-item-name">${item.title}</a>
                                <div class="mb-1">
                                    <span class="cart-item-price fw-bold">${item.price}</span>
                                    ${item.oldPrice ? `<span class="cart-item-original-price small text-muted text-decoration-line-through ms-2">${item.oldPrice}</span>` : ''}
                                </div>
                                ${optionsHTML}
                            </div>
                        </div>
                    </td>
                    <td class="text-center">
                        <div class="cart-qty-picker d-inline-flex">
                            <button class="cart-qty-btn cart-minus">-</button>
                            <input type="number" value="${item.qty}" min="1" class="cart-qty-input" readonly>
                            <button class="cart-qty-btn cart-plus">+</button>
                        </div>
                        <div class="mt-2">
                            <span class="remove-item text-muted" style="cursor:pointer;"><i class="fa-regular fa-trash-can"></i></span>
                        </div>
                    </td>
                    <td class="text-end fw-bold">₹ ${lineTotal.toFixed(2)}</td>
                </tr>
            `;
        }).join('');

        const total = cart.reduce((sum, item) => {
            const priceStr = String(item.price || "0");
            const priceMatch = priceStr.match(/(\d+(\.\d+)?)/);
            const price = priceMatch ? parseFloat(priceMatch[0]) : 0;
            return sum + (price * item.qty);
        }, 0);

        if (pageSubtotal) pageSubtotal.innerText = `₹ ${total.toFixed(2)}`;
        updateCartTotalDisplay(total);
    }

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-to-cart-btn');
        if (btn) {
            // Check if it's a Reels button
            if (btn.classList.contains('reel-add-btn')) {
                const title = btn.getAttribute('data-title');
                const price = btn.getAttribute('data-price');
                const uniqueId = `${title}_${price}`;

                addToCart({
                    id: uniqueId,
                    title: title,
                    price: price,
                    oldPrice: null,
                    img: btn.getAttribute('data-img'),
                    options: {},
                    qty: 1
                });
                return;
            }

            // Normal product card
            const card = btn.closest('.product-card');
            if (card) {
                // Try to get data from wishlist icon attributes first (Source of Truth)
                const wishlistIcon = card.querySelector('.wishlist-icon');
                let title, price, img;

                if (wishlistIcon) {
                    title = wishlistIcon.getAttribute('data-title');
                    price = wishlistIcon.getAttribute('data-price');
                    img = wishlistIcon.getAttribute('data-img');
                }

                // Fallback to DOM elements if data attributes are missing
                if (!title) {
                    const titleEl = card.querySelector('h6');
                    title = titleEl ? titleEl.innerText.trim() : null;
                }
                if (!price) {
                    const priceEl = card.querySelector('.new-price');
                    price = priceEl ? priceEl.innerText.trim() : null;
                }
                if (!img) {
                    const imgEl = card.querySelector('.product-image img');
                    img = imgEl ? imgEl.src : '';
                }

                if (!title || !price) return;

                const qtyInput = card.querySelector('.qty-input');
                const oldPriceEl = card.querySelector('.old-price');

                // Get options
                const options = {};
                const select = card.querySelector('.form-select');
                if (select) {
                    const firstVal = select.options[0] ? select.options[0].text : "Option";
                    let type = "Option";
                    if (firstVal.match(/^\d+$/)) type = "Size";
                    else if (["Gold", "Silver", "Rose Gold", "Brown"].includes(firstVal)) type = "Color";

                    options[type] = select.value;
                }

                const uniqueId = `${title}_${price}`;

                addToCart({
                    id: uniqueId,
                    title: title,
                    price: price,
                    oldPrice: oldPriceEl ? oldPriceEl.innerText.trim() : null,
                    img: img,
                    options: options,
                    qty: qtyInput ? parseInt(qtyInput.value) : 1
                });
            }
        }
    });

    // Cart Actions Delegation
    document.addEventListener('click', (e) => {
        const minus = e.target.closest('.cart-minus');
        const plus = e.target.closest('.cart-plus');
        const remove = e.target.closest('.remove-item');

        if (minus || plus || remove) {
            const row = e.target.closest('[data-index]');
            if (!row) return;
            const index = parseInt(row.getAttribute('data-index'));

            if (remove) {
                cart.splice(index, 1);
            } else if (plus) {
                cart[index].qty++;
            } else if (minus) {
                if (cart[index].qty > 1) cart[index].qty--;
            }
            saveCart();
        }
    });

    // Initial Load - ensure everything is synced
    updateCartCount();
    renderSideCart();
    if (document.getElementById('cart-items-body')) renderCartPage();

    // --- NEWS SLIDER PING-PONG LOGIC ---
    const newsSlider = document.getElementById('newsSlider');
    const newsCards = document.querySelectorAll('.news-card');

    if (newsSlider && newsCards.length > 0) {
        let newsIndex = 0;
        let newsInterval;

        function getNewsVisible() {
            if (window.innerWidth <= 576) return 1;
            if (window.innerWidth <= 991) return 2;
            return 3;
        }

        function updateNewsSlider() {
            const cardWidth = newsCards[0].getBoundingClientRect().width;
            const offset = -(newsIndex * cardWidth);
            newsSlider.style.transform = `translateX(${offset}px)`;
        }

        function moveNews() {
            const visibleCount = getNewsVisible();
            const maxIndex = newsCards.length - visibleCount;

            if (maxIndex <= 0) return;

            if (newsIndex < maxIndex) {
                newsIndex++;
            } else {
                newsIndex = 0; // Loop back to start
            }

            updateNewsSlider();
        }

        function startNewsAutoSlide() {
            stopNewsAutoSlide();
            newsInterval = setInterval(moveNews, 3000);
        }

        function stopNewsAutoSlide() {
            if (newsInterval) clearInterval(newsInterval);
        }

        newsSlider.addEventListener('mouseenter', stopNewsAutoSlide);
        newsSlider.addEventListener('mouseleave', startNewsAutoSlide);

        window.addEventListener('resize', () => {
            const visibleCount = getNewsVisible();
            const maxIndex = Math.max(0, newsCards.length - visibleCount);
            if (newsIndex > maxIndex) {
                newsIndex = maxIndex;
            }
            updateNewsSlider();
        });

        startNewsAutoSlide();
    }

    // --- WATCH & SHOP REELS SLIDER LOGIC ---
    const reelsSlider = document.getElementById('reelsSlider');
    const reelItems = document.querySelectorAll('.reel-item');
    const reelPrev = document.getElementById('reelPrev');
    const reelNext = document.getElementById('reelNext');

    if (reelsSlider && reelItems.length > 0) {
        let reelIndex = 0;

        function getReelsVisible() {
            if (window.innerWidth <= 500) return 1;
            if (window.innerWidth <= 800) return 2;
            if (window.innerWidth <= 1100) return 3;
            if (window.innerWidth <= 1400) return 4;
            return 5;
        }

        function updateReelsSlider() {
            const itemWidth = reelItems[0].getBoundingClientRect().width;
            // Support dynamic gap (0 on mobile, 30 on desktop)
            const gap = window.innerWidth <= 500 ? 0 : 30; 
            const offset = -(reelIndex * (itemWidth + gap));
            reelsSlider.style.transform = `translateX(${offset}px)`;
        }

        function moveReelsNext() {
            const visibleCount = getReelsVisible();
            const maxIndex = reelItems.length - visibleCount;

            if (reelIndex < maxIndex) {
                reelIndex++;
            } else {
                reelIndex = 0; // Loop back
            }
            updateReelsSlider();
        }

        function moveReelsPrev() {
            if (reelIndex > 0) {
                reelIndex--;
            } else {
                const visibleCount = getReelsVisible();
                reelIndex = Math.max(0, reelItems.length - visibleCount);
            }
            updateReelsSlider();
        }

        if (reelNext) reelNext.addEventListener('click', moveReelsNext);
        if (reelPrev) reelPrev.addEventListener('click', moveReelsPrev);

        window.addEventListener('resize', () => {
            const visibleCount = getReelsVisible();
            const maxIndex = Math.max(0, reelItems.length - visibleCount);
            if (reelIndex > maxIndex) {
                reelIndex = maxIndex;
            }
            updateReelsSlider();
        });

        // Add to Cart integration for Reels
        document.querySelectorAll('.reel-add-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const title = btn.getAttribute('data-title');
                const price = btn.getAttribute('data-price');
                const img = btn.getAttribute('data-img');

                // Call the existing addToCartUI function from script.js scope
                if (typeof addToCart === 'function') {
                    addToCart({
                        id: title,
                        title: title,
                        price: price,
                        img: img,
                        options: {},
                        qty: 1
                    });
                }
            });
        });
    }
    // Scroll to Top functionality
    const scrollToTopBtn = document.getElementById('scrollToTopFooter');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Smooth scroll for hash links (like SHOP NOW)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                targetEl.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

}); // End of main DOMContentLoaded
