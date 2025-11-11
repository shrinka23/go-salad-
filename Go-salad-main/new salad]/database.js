// database.js - Local database for cart and orders

class FreshGreensDatabase {
    constructor() {
        this.init();
    }

    init() {
        // Initialize database structure if it doesn't exist
        if (!localStorage.getItem('freshgreens_products')) {
            this.initializeProducts();
        }
        if (!localStorage.getItem('freshgreens_orders')) {
            localStorage.setItem('freshgreens_orders', JSON.stringify([]));
        }
        if (!localStorage.getItem('freshgreens_carts')) {
            localStorage.setItem('freshgreens_carts', JSON.stringify({}));
        }
    }

    initializeProducts() {
        const products = {
            premade: [
                {
                    id: 1,
                    name: "Mediterranean Bliss",
                    price: 189,
                    description: "Mixed greens with feta, olives, cucumbers, tomatoes, and lemon herb dressing",
                    category: "premade",
                    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
                    nutrition: {
                        calories: 450,
                        protein: 18,
                        carbs: 35,
                        fat: 12,
                        fiber: 12
                    },
                    tags: ["vegan", "gluten-free"],
                    available: true
                },
                {
                    id: 2,
                    name: "Protein Power Bowl",
                    price: 219,
                    description: "Grilled chicken, quinoa, black beans, corn, avocado, and cilantro lime dressing",
                    category: "premade",
                    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
                    nutrition: {
                        calories: 520,
                        protein: 32,
                        carbs: 45,
                        fat: 18,
                        fiber: 8
                    },
                    tags: ["high-protein", "low-carb"],
                    available: true
                },
                {
                    id: 3,
                    name: "Asian Crunch",
                    price: 199,
                    description: "Napa cabbage, carrots, edamame, mandarin oranges, almonds, and ginger sesame dressing",
                    category: "premade",
                    image: "https://images.unsplash.com/photo-1561336312-9433cda7b78c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
                    nutrition: {
                        calories: 380,
                        protein: 14,
                        carbs: 42,
                        fat: 16,
                        fiber: 10
                    },
                    tags: ["vegan", "dairy-free"],
                    available: true
                },
                {
                    id: 4,
                    name: "Classic Caesar",
                    price: 179,
                    description: "Crisp romaine, parmesan, croutons, and our signature Caesar dressing",
                    category: "premade",
                    image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
                    nutrition: {
                        calories: 420,
                        protein: 15,
                        carbs: 38,
                        fat: 22,
                        fiber: 6
                    },
                    tags: ["vegetarian", "classic"],
                    available: true
                }
            ],
            ingredients: {
                bases: [
                    { id: 1, name: "Mixed Greens", price: 0, category: "base", available: true },
                    { id: 2, name: "Spinach", price: 0, category: "base", available: true },
                    { id: 3, name: "Kale", price: 0, category: "base", available: true },
                    { id: 4, name: "Romaine", price: 0, category: "base", available: true },
                    { id: 5, name: "Arugula", price: 15, category: "base", available: true }
                ],
                proteins: [
                    { id: 6, name: "Grilled Chicken", price: 65, category: "protein", available: true },
                    { id: 7, name: "Salmon", price: 85, category: "protein", available: true },
                    { id: 8, name: "Tofu", price: 45, category: "protein", available: true },
                    { id: 9, name: "Chickpeas", price: 35, category: "protein", available: true },
                    { id: 10, name: "Hard-Boiled Eggs", price: 30, category: "protein", available: true }
                ],
                vegetables: [
                    { id: 11, name: "Cucumber", price: 15, category: "vegetable", available: true },
                    { id: 12, name: "Tomatoes", price: 20, category: "vegetable", available: true },
                    { id: 13, name: "Bell Peppers", price: 25, category: "vegetable", available: true },
                    { id: 14, name: "Carrots", price: 15, category: "vegetable", available: true },
                    { id: 15, name: "Broccoli", price: 20, category: "vegetable", available: true },
                    { id: 16, name: "Red Onion", price: 12, category: "vegetable", available: true }
                ],
                fruits: [
                    { id: 17, name: "Apple Slices", price: 25, category: "fruit", available: true },
                    { id: 18, name: "Berries Mix", price: 40, category: "fruit", available: true },
                    { id: 19, name: "Orange Segments", price: 30, category: "fruit", available: true },
                    { id: 20, name: "Pomegranate", price: 35, category: "fruit", available: true }
                ],
                toppings: [
                    { id: 21, name: "Almonds", price: 25, category: "topping", available: true },
                    { id: 22, name: "Sunflower Seeds", price: 15, category: "topping", available: true },
                    { id: 23, name: "Feta Cheese", price: 30, category: "topping", available: true },
                    { id: 24, name: "Croutons", price: 15, category: "topping", available: true },
                    { id: 25, name: "Avocado", price: 40, category: "topping", available: true }
                ],
                dressings: [
                    { id: 26, name: "Lemon Herb Vinaigrette", price: 0, category: "dressing", available: true },
                    { id: 27, name: "Balsamic Glaze", price: 0, category: "dressing", available: true },
                    { id: 28, name: "Greek Yogurt Ranch", price: 10, category: "dressing", available: true },
                    { id: 29, name: "Tahini Dressing", price: 10, category: "dressing", available: true }
                ]
            }
        };

        localStorage.setItem('freshgreens_products', JSON.stringify(products));
    }

    // Product Methods
    getProducts() {
        return JSON.parse(localStorage.getItem('freshgreens_products'));
    }

    getPremadeSalads() {
        const products = this.getProducts();
        return products.premade;
    }

    getIngredients() {
        const products = this.getProducts();
        return products.ingredients;
    }

    getProductById(id) {
        const products = this.getProducts();
        
        // Check premade salads
        const premade = products.premade.find(product => product.id === parseInt(id));
        if (premade) return premade;

        // Check ingredients
        for (const category in products.ingredients) {
            const ingredient = products.ingredients[category].find(item => item.id === parseInt(id));
            if (ingredient) return ingredient;
        }

        return null;
    }

    // Cart Methods
    getCart(userId) {
        const carts = JSON.parse(localStorage.getItem('freshgreens_carts'));
        const uid = String(userId || 'guest');
        return carts[uid] || { items: [], total: 0 };
    }

    addToCart(userId, product, quantity = 1, customizations = {}) {
        const carts = JSON.parse(localStorage.getItem('freshgreens_carts'));
        const uid = String(userId || 'guest');
        // Debugging: log addToCart operations
        try {
            console.log('[DB] addToCart called for userId=', uid, 'product=', product, 'customizations=', customizations);
        } catch (e) {}
        let userCart = carts[uid] || { items: [], total: 0 };

        // Check if item already exists in cart
        const existingItemIndex = userCart.items.findIndex(item => 
            item.product.id === product.id && 
            JSON.stringify(item.customizations) === JSON.stringify(customizations)
        );

        if (existingItemIndex > -1) {
            // Update quantity
            userCart.items[existingItemIndex].quantity += quantity;
        } else {
            // Add new item
            userCart.items.push({
                id: Date.now().toString(),
                product,
                quantity,
                customizations,
                addedAt: new Date().toISOString()
            });
        }

        // Update total
        userCart.total = this.calculateCartTotal(userCart.items);

        // Save back to localStorage
        carts[uid] = userCart;
        localStorage.setItem('freshgreens_carts', JSON.stringify(carts));

        // Debugging: log result
        try {
            console.log('[DB] cart saved for', uid, carts[uid]);
        } catch (e) {}

        return userCart;
    }

    updateCartItem(userId, itemId, quantity) {
        const carts = JSON.parse(localStorage.getItem('freshgreens_carts'));
        const uid = String(userId || 'guest');
        const userCart = carts[uid];

        if (!userCart) return null;

        const itemIndex = userCart.items.findIndex(item => item.id === itemId);
        
        if (itemIndex > -1) {
            if (quantity <= 0) {
                // Remove item if quantity is 0 or less
                userCart.items.splice(itemIndex, 1);
            } else {
                // Update quantity
                userCart.items[itemIndex].quantity = quantity;
            }

            // Update total
            userCart.total = this.calculateCartTotal(userCart.items);

            // Save back to localStorage
            carts[uid] = userCart;
            localStorage.setItem('freshgreens_carts', JSON.stringify(carts));

            return userCart;
        }

        return null;
    }

    removeFromCart(userId, itemId) {
        const carts = JSON.parse(localStorage.getItem('freshgreens_carts'));
        const uid = String(userId || 'guest');
        const userCart = carts[uid];

        if (!userCart) return null;

        userCart.items = userCart.items.filter(item => item.id !== itemId);
        userCart.total = this.calculateCartTotal(userCart.items);

        // Save back to localStorage
    carts[uid] = userCart;
    localStorage.setItem('freshgreens_carts', JSON.stringify(carts));

        return userCart;
    }

    clearCart(userId) {
        const carts = JSON.parse(localStorage.getItem('freshgreens_carts'));
        const uid = String(userId || 'guest');
        carts[uid] = { items: [], total: 0 };
        localStorage.setItem('freshgreens_carts', JSON.stringify(carts));
        
        return { items: [], total: 0 };
    }

    calculateCartTotal(items) {
        return items.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);
    }

    getCartItemCount(userId) {
        const cart = this.getCart(userId);
        return cart.items.reduce((count, item) => count + item.quantity, 0);
    }

    // Order Methods
    createOrder(userId, orderData) {
        const orders = JSON.parse(localStorage.getItem('freshgreens_orders'));
        
        const order = {
            id: 'ORD' + Date.now(),
            userId: userId,
            ...orderData,
            status: 'pending',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        orders.push(order);
        localStorage.setItem('freshgreens_orders', JSON.stringify(orders));

        // Add to user's order history
        this.addOrderToUserHistory(userId, order);

        // Clear user's cart after successful order
        this.clearCart(userId);

        return order;
    }

    getOrders(userId) {
        const orders = JSON.parse(localStorage.getItem('freshgreens_orders'));
        return orders.filter(order => order.userId === userId);
    }

    getOrderById(orderId) {
        const orders = JSON.parse(localStorage.getItem('freshgreens_orders'));
        return orders.find(order => order.id === orderId);
    }

    updateOrderStatus(orderId, status) {
        const orders = JSON.parse(localStorage.getItem('freshgreens_orders'));
        const orderIndex = orders.findIndex(order => order.id === orderId);

        if (orderIndex > -1) {
            orders[orderIndex].status = status;
            orders[orderIndex].updatedAt = new Date().toISOString();
            localStorage.setItem('freshgreens_orders', JSON.stringify(orders));
            return orders[orderIndex];
        }

        return null;
    }

    addOrderToUserHistory(userId, order) {
        const users = JSON.parse(localStorage.getItem('freshgreens_users')) || [];
        const userIndex = users.findIndex(user => user.id === userId);

        if (userIndex > -1) {
            if (!users[userIndex].orderHistory) {
                users[userIndex].orderHistory = [];
            }

            users[userIndex].orderHistory.unshift({
                id: order.id,
                date: order.createdAt,
                items: order.items.map(item => item.product.name),
                total: order.total,
                status: order.status
            });

            localStorage.setItem('freshgreens_users', JSON.stringify(users));

            // Update current session if it's the same user
            const currentUser = JSON.parse(localStorage.getItem('freshgreens_current_user'));
            if (currentUser && currentUser.id === userId) {
                localStorage.setItem('freshgreens_current_user', JSON.stringify(users[userIndex]));
            }
        }
    }

    // User Methods
    getUserOrders(userId) {
        const users = JSON.parse(localStorage.getItem('freshgreens_users')) || [];
        const user = users.find(user => user.id === userId);
        return user ? user.orderHistory || [] : [];
    }
}

// Create global database instance
const freshGreensDB = new FreshGreensDatabase();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = freshGreensDB;
}