// script.js - cleaned & fixed for FreshGreens

// --------- Cart functionality ---------
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const countEl = document.querySelector('.cart-count');
    if (!countEl) return;
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    countEl.textContent = count;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(id, name, price, isCustom = false, customIngredients = null) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id,
            name,
            price: Number(price),
            quantity: 1,
            isCustom,
            customIngredients
        });
    }

    saveCart();
    updateCartCount();
    updateCartModal();

    alert(`${name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartCount();
    updateCartModal();
}

function updateQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        saveCart();
        updateCartCount();
        updateCartModal();
    }
}

function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        cartTotal.textContent = '0';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = Number(item.price) * item.quantity;
        total += itemTotal;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">₱${Number(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" data-id="${item.id}" data-change="-1">-</button>
                <span class="cart-item-qty">${item.quantity}</span>
                <button class="quantity-btn" data-id="${item.id}" data-change="1">+</button>
                <button class="btn btn-outline btn-remove" data-id="${item.id}">Remove</button>
            </div>
        `;

        cartItems.appendChild(cartItem);
    });

    cartTotal.textContent = Math.round(total);
}

// Attach cart modal and add-to-cart listeners and the builder logic after DOM ready
document.addEventListener('DOMContentLoaded', function () {
    // Cart modal toggle listeners
    const cartIcon = document.getElementById('cartIcon');
    const cartModal = document.getElementById('cartModal');
    const overlay = document.getElementById('overlay');
    const closeCart = document.getElementById('closeCart');

    if (cartIcon && cartModal && overlay) {
        cartIcon.addEventListener('click', function (e) {
            e.preventDefault();
            cartModal.classList.add('active');
            overlay.classList.add('active');
            updateCartModal();
        });
    }

    if (closeCart && cartModal && overlay) {
        closeCart.addEventListener('click', function () {
            cartModal.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    if (overlay && cartModal) {
        overlay.addEventListener('click', function () {
            cartModal.classList.remove('active');
            this.classList.remove('active');
        });
    }

    // Delegate quantity and remove button clicks inside the cart (event delegation)
    document.getElementById('cartItems')?.addEventListener('click', function (e) {
        const target = e.target;
        if (target.matches('.quantity-btn')) {
            const id = target.getAttribute('data-id');
            const change = Number(target.getAttribute('data-change'));
            updateQuantity(id, change);
        } else if (target.matches('.btn-remove')) {
            const id = target.getAttribute('data-id');
            removeFromCart(id);
        }
    });

    // Add to cart buttons for pre-made salads
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function () {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = Number(this.getAttribute('data-price')) || 0;
            addToCart(id, name, price);
        });
    });

    // Initialize cart display
    updateCartCount();
    updateCartModal();

    // --------- Salad Builder Functionality ---------
    let currentStep = 1;
    const totalSteps = 7;

    const selectedIngredients = {
        base: { id: '1', name: 'Mixed Greens', price: 0 },
        protein: null,
        vegetables: [],
        fruits: [],
        toppings: [],
        dressing: null
    };

    const basePrice = 149;

    const prevBtn = document.getElementById('prev-step');
    const nextBtn = document.getElementById('next-step');

    function goToStep(step) {
        // hide all step contents
        document.querySelectorAll('.builder-step-content').forEach(content => content.classList.remove('active'));
        const currentContent = document.getElementById(`step-${step}`);
        if (currentContent) currentContent.classList.add('active');

        // update step indicators
        document.querySelectorAll('.builder-step').forEach(stepEl => stepEl.classList.remove('active'));
        const indicator = document.querySelector(`.builder-step[data-step="${step}"]`);
        if (indicator) indicator.classList.add('active');

        prevBtn && (prevBtn.disabled = step === 1);

        if (step === totalSteps) {
            nextBtn && (nextBtn.style.display = 'none');
            updateReview();
        } else {
            nextBtn && (nextBtn.style.display = 'inline-block');
            nextBtn && (nextBtn.textContent = `Next: ${getNextStepName(step)}`);
        }

        currentStep = step;
        updateStepSelections(step);
    }

    function getNextStepName(step) {
        const stepNames = {
            1: 'Select Protein',
            2: 'Add Veggies',
            3: 'Pick Fruits',
            4: 'Toppings & Extras',
            5: 'Dressing',
            6: 'Review'
        };
        return stepNames[step] || 'Next';
    }

    function updateStepSelections(step) {
        // ensure UI shows what's in selectedIngredients
        if (step === 1) {
            document.querySelectorAll('#base-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                if (selectedIngredients.base && selectedIngredients.base.id === id) option.classList.add('selected');
                else option.classList.remove('selected');
            });
        } else if (step === 2) {
            document.querySelectorAll('#protein-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                if (selectedIngredients.protein && selectedIngredients.protein.id === id) option.classList.add('selected');
                else option.classList.remove('selected');
            });
        } else if (step === 3) {
            document.querySelectorAll('#vegetable-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                const isSelected = selectedIngredients.vegetables.some(v => v.id === id);
                option.classList.toggle('selected', isSelected);
            });
        } else if (step === 4) {
            document.querySelectorAll('#fruit-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                const isSelected = selectedIngredients.fruits.some(f => f.id === id);
                option.classList.toggle('selected', isSelected);
            });
        } else if (step === 5) {
            document.querySelectorAll('#topping-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                const isSelected = selectedIngredients.toppings.some(t => t.id === id);
                option.classList.toggle('selected', isSelected);
            });
        } else if (step === 6) {
            document.querySelectorAll('#dressing-options .builder-option').forEach(option => {
                const id = option.getAttribute('data-id');
                if (selectedIngredients.dressing && selectedIngredients.dressing.id === id) option.classList.add('selected');
                else option.classList.remove('selected');
            });
        }
    }

    // Next / Prev buttons
    nextBtn?.addEventListener('click', function () {
        if (currentStep < totalSteps) goToStep(currentStep + 1);
    });

    prevBtn?.addEventListener('click', function () {
        if (currentStep > 1) goToStep(currentStep - 1);
    });

    // Step indicator clicks (allow going back)
    document.querySelectorAll('.builder-step').forEach(stepEl => {
        stepEl.addEventListener('click', function () {
            const stepNumber = parseInt(this.getAttribute('data-step'));
            if (stepNumber <= currentStep) goToStep(stepNumber);
        });
    });

    // --------- Selection logic (fixed) ---------
    document.querySelectorAll('.builder-option').forEach(option => {
        option.addEventListener('click', function () {
            const type = this.getAttribute('data-type');     // e.g., 'vegetable'
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = Number(this.getAttribute('data-price')) || 0;

            // map singular dataset types to the keys in selectedIngredients
            const typeMap = {
                base: 'base',
                protein: 'protein',
                vegetable: 'vegetables',
                fruit: 'fruits',
                topping: 'toppings',
                dressing: 'dressing'
            };

            const key = typeMap[type];
            if (!key) return;

            const isArrayType = Array.isArray(selectedIngredients[key]);

            if (!isArrayType) {
                // single selection (base, protein, dressing)
                document.querySelectorAll(`.builder-option[data-type="${type}"]`).forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                selectedIngredients[key] = { id, name, price };
            } else {
                // multi selection (vegetables, fruits, toppings)
                const limits = { vegetables: 5, fruits: 3, toppings: 3 };
                const isSelected = this.classList.contains('selected');
                const currentCount = selectedIngredients[key].length;

                if (isSelected) {
                    // deselect
                    this.classList.remove('selected');
                    selectedIngredients[key] = selectedIngredients[key].filter(item => item.id !== id);
                } else {
                    // select (respect limit)
                    if (currentCount < (limits[key] || 999)) {
                        this.classList.add('selected');
                        selectedIngredients[key].push({ id, name, price });
                    } else {
                        alert(`You can only select up to ${limits[key]} ${key}.`);
                        return;
                    }
                }
            }

            updateSummary();
            updatePrice();
        });
    });

    // --------- Summary & Price ---------
    function updateSummary() {
        document.getElementById('summary-base').textContent = selectedIngredients.base?.name || 'Not selected';
        document.getElementById('summary-protein').textContent = selectedIngredients.protein?.name || 'Not selected';
        document.getElementById('summary-veggies').textContent = selectedIngredients.vegetables.length ? selectedIngredients.vegetables.map(v => v.name).join(', ') : 'Not selected';
        document.getElementById('summary-fruits').textContent = selectedIngredients.fruits.length ? selectedIngredients.fruits.map(f => f.name).join(', ') : 'Not selected';
        document.getElementById('summary-toppings').textContent = selectedIngredients.toppings.length ? selectedIngredients.toppings.map(t => t.name).join(', ') : 'Not selected';
        document.getElementById('summary-dressing').textContent = selectedIngredients.dressing?.name || 'Not selected';
    }

    function updatePrice() {
        let total = basePrice;

        // add all selected ingredients prices
        // base/protein/dressing might be objects, others arrays
        Object.values(selectedIngredients).forEach(value => {
            if (Array.isArray(value)) {
                value.forEach(i => { total += Number(i.price) || 0; });
            } else if (value && value.price) {
                total += Number(value.price) || 0;
            }
        });

        const summaryTotalEl = document.getElementById('summary-total');
        const customPriceEl = document.getElementById('custom-salad-price');
        if (summaryTotalEl) summaryTotalEl.textContent = Math.round(total);
        if (customPriceEl) customPriceEl.textContent = Math.round(total);
    }

    // --------- Review & Nutrition ---------
    function updateReview() {
        document.getElementById('review-base').textContent = selectedIngredients.base?.name || 'Not selected';
        document.getElementById('review-protein').textContent = selectedIngredients.protein?.name || 'Not selected';
        document.getElementById('review-veggies').textContent = selectedIngredients.vegetables.length ? selectedIngredients.vegetables.map(v => v.name).join(', ') : 'Not selected';
        document.getElementById('review-fruits').textContent = selectedIngredients.fruits.length ? selectedIngredients.fruits.map(f => f.name).join(', ') : 'Not selected';
        document.getElementById('review-toppings').textContent = selectedIngredients.toppings.length ? selectedIngredients.toppings.map(t => t.name).join(', ') : 'Not selected';
        document.getElementById('review-dressing').textContent = selectedIngredients.dressing?.name || 'Not selected';

        updateNutritionInfo();
    }

    function updateNutritionInfo() {
        // base values
        let calories = 15, protein = 1, carbs = 3, fat = 0, fiber = 2;

        if (selectedIngredients.protein) {
            calories += 80; protein += 15; fat += 5;
        }

        selectedIngredients.vegetables.forEach(() => { calories += 10; fiber += 1; carbs += 2; });
        selectedIngredients.fruits.forEach(() => { calories += 25; carbs += 6; fiber += 1; });
        selectedIngredients.toppings.forEach(() => { calories += 30; fat += 2; fiber += 0.5; });

        document.getElementById('nutrition-calories').textContent = Math.round(calories);
        document.getElementById('nutrition-protein').textContent = Math.round(protein) + 'g';
        document.getElementById('nutrition-carbs').textContent = Math.round(carbs) + 'g';
        document.getElementById('nutrition-fat').textContent = Math.round(fat) + 'g';
        document.getElementById('nutrition-fiber').textContent = Math.round(fiber) + 'g';
    }

    // --------- Add custom salad to cart ---------
    document.getElementById('add-custom-to-cart')?.addEventListener('click', function () {
        const customId = 'custom-' + Date.now();
        const price = Number(document.getElementById('custom-salad-price')?.textContent) || basePrice;

        let description = 'Custom Salad with: ' + (selectedIngredients.base?.name || 'Base');

        if (selectedIngredients.protein) description += ', ' + selectedIngredients.protein.name;
        if (selectedIngredients.vegetables.length) description += ', ' + selectedIngredients.vegetables.map(v => v.name).join(', ');
        if (selectedIngredients.fruits.length) description += ', ' + selectedIngredients.fruits.map(f => f.name).join(', ');
        if (selectedIngredients.toppings.length) description += ', ' + selectedIngredients.toppings.map(t => t.name).join(', ');
        if (selectedIngredients.dressing) description += ', ' + selectedIngredients.dressing.name + ' dressing';

        addToCart(customId, description, price, true, JSON.parse(JSON.stringify(selectedIngredients)));

        resetBuilder();
    });

    // --------- Reset builder ---------
    function resetBuilder() {
        selectedIngredients.base = { id: '1', name: 'Mixed Greens', price: 0 };
        selectedIngredients.protein = null;
        selectedIngredients.vegetables = [];
        selectedIngredients.fruits = [];
        selectedIngredients.toppings = [];
        selectedIngredients.dressing = null;

        document.querySelectorAll('.builder-option').forEach(opt => opt.classList.remove('selected'));

        // select default base UI
        const defaultBase = document.querySelector('.builder-option[data-id="1"]');
        if (defaultBase) defaultBase.classList.add('selected');

        goToStep(1);
        updateSummary();
        updatePrice();
    }

    // start building button
    document.getElementById('startBuilding')?.addEventListener('click', function () {
        document.getElementById('builder')?.scrollIntoView({ behavior: 'smooth' });
    });

    // category buttons (UI only)
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', function () {
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            // add filtering logic later if needed
        });
    });

    // initial UI sync
    updateSummary();
    updatePrice();
    updateStepSelections(1);
}); // end DOMContentLoaded
