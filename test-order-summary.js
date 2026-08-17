import { renderOrderSummary } from '../../scripts/checkout/order-summary.js';
import { cart } from '../../data/cart-class.js';
import { loadProductFetch } from '../../data/products.js';
describe('TEST SUITE:renderOrderSummary', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  beforeAll( async ()=>{
   await loadProductFetch();
  });
  it('should render correctly', () => {
    document.querySelector('.jasmine_content').innerHTML = `
      <div class="js-checkout-cart"></div>
      <div class="js-return-to-home-link"></div>
    `;
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliveryOptionId: '1'
        },
        {
          productId: productId2,
          quantity: 1,
          deliveryOptionId: '2'
        }
      ]);
    });

    cart.cartItems = JSON.parse(localStorage.getItem('CART'));

    renderOrderSummary();

    expect(document.querySelectorAll('.cart-item-container').length)
      .toBe(2);

    expect(document.querySelector(`.js-product-name-${productId1}`).textContent)
      .toContain('Black and Gray Athletic Cotton Socks - 6 Pairs');

    expect(document.querySelector(`.js-product-name-${productId2}`).textContent)
      .toContain('Intermediate Size Basketball');

    expect(document.querySelector(`.js-product-price-${productId1}`).textContent)
      .toContain('$10.90');

    expect(document.querySelector(`.js-quantity-label-${productId1}`).textContent)
      .toContain('2');

    document.querySelector('.jasmine_content').innerHTML = '';
  });
});