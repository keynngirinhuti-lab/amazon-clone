export class Cart {
    cartItems;
    #loadCart() {
        this.cartItems = JSON.parse(localStorage.getItem('CART')) || [];
    }
    constructor() {
        this.#loadCart();
    }
    addToCart(productId) {
        let matchingItem; 
        this.cartItems.forEach(cartItem => {
            if (cartItem.productId === productId) {
                matchingItem = cartItem;
                return;
            }
            });
            if (matchingItem) {
            matchingItem.quantity++;
            }
            else{
            this.cartItems.push({
            productId,
            quantity: 1,
            deliveryOptionId :'1'
        });
        }
        this.#saveCart();
    }
    removeFromCart(productId) {
        this.cartItems = this.cartItems.filter((cartItem) => cartItem.productId !== productId);
        this.#saveCart();
    }
    #saveCart() {
        localStorage.setItem('CART', JSON.stringify(this.cartItems));
    };
    cartCount() {
        let cartCount = 0;
        this.cartItems.forEach(cartItem => {
        cartCount += cartItem.quantity;
        });
        return cartCount;
    }
    updateCartQuantity(productId, newQuantity) {
        let matchingItem;

        this.cartItems.forEach((cartItem) => {
            if (cartItem.productId === productId) {
            matchingItem = cartItem;
            }
        });

        if (matchingItem) {
            matchingItem.quantity = newQuantity;
            this.#saveCart();
        }
        }
        updateDeliveyOptionId (productId, deliveryOptionId){
            let matchingItem; 
            this.cartItems.forEach(cartItem => {
                if (cartItem.productId === productId) {
                    matchingItem = cartItem;
                    return;
                }
                });
            matchingItem.deliveryOptionId = deliveryOptionId;
            this.#saveCart();
        
    }
}
export const cart = new Cart();