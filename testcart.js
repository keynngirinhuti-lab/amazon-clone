import {addToCart,cart,loadCart,removeFromCart} from '../../data/cart.js';
describe('TEST SUITE:Cart', () => {
  const productId1='e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2='15b6fc6f-327a-4ec4-896f-486349e85a3d';
    beforeEach(()=>{
    spyOn(localStorage, 'setItem').and.callFake(() => {});
       spyOn(localStorage, 'getItem').and.callFake(() => {
        return JSON.stringify([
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
        ]);
        
      });
    })
    it('should add the quantity to an existing item', () => {
        loadCart();
        addToCart('15b6fc6f-327a-4ec4-896f-486349e85a3d');
        expect(cart[0].quantity).toEqual(2);
    })
    it('should add a new product to the cart',()=>{
        loadCart();
        addToCart('1');
        expect(cart.length).toEqual(3);
    })
    it('should remove an existing product id from the cart',()=>{
        loadCart();
        removeFromCart(productId1);
        expect(cart[0].productId).toEqual(productId2);
    })
});