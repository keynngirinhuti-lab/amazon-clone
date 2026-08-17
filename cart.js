export let cart=JSON.parse(localStorage.getItem('CART')) || [];
export function loadCart() {
  cart=JSON.parse(localStorage.getItem('CART')) || [];
}
export function addToCart(productId) {
        let matchingItem; 
        cart.forEach(cartItem => {
            if (cartItem.productId === productId) {
                matchingItem = cartItem;
                return;
            }
            });
            if (matchingItem) {
            matchingItem.quantity++;
            }
            else{
            cart.push({
            productId,
            quantity: 1,
            deliveryOptionId :'1'
        });
        }
        localStorage.setItem('CART', JSON.stringify(cart));
}
export function removeFromCart(productId) {
  cart = cart.filter((cartItem) => cartItem.productId !== productId);
  saveCart();
}
export function saveCart() {
  localStorage.setItem('CART', JSON.stringify(cart));
};
export function cartCount() {
  let cartCount = 0;
    cart.forEach(cartItem => {
      cartCount += cartItem.quantity;
    });
    return cartCount;
}
export function updateCartQuantity(productId, newQuantity) {
  let matchingItem;

  cart.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity = newQuantity;
    saveCart();
  }
}
export function updateDeliveyOptionId (productId, deliveryOptionId){
  let matchingItem; 
        cart.forEach(cartItem => {
            if (cartItem.productId === productId) {
                matchingItem = cartItem;
                return;
            }
            });
            matchingItem.deliveryOptionId = deliveryOptionId;
            saveCart();
    
}
