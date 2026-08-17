import {Cart} from '../../data/cart-class.js';
describe('TEST SUITE :Cart oop', () => {
    beforeEach(()=>{
    })
  const productId1='e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2='15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const cart = new Cart()
    cart.cartItems=[
        {
            productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
            quantity: 2,
            deliveryOptionId: '1'
        },
        {
            productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
            quantity: 1,
            deliveryOptionId: '1'
        },
    ];
    it('should add the quantity to an existing item', () => {
       cart.addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
        expect(cart.cartItems[0].quantity).toEqual(2);
    })
   // it('should add a new product to the cart',()=>{
    //    cart.addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3');
    //    expect(cart.cartItems.length).toEqual(3);
   // })
    it('should remove an existing product id from the cart',()=>{
        cart.removeFromCart(productId1);
        expect(cart.cartItems[0].productId).toEqual(productId2);
    })
});