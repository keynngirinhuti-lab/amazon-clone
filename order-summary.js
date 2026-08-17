import { cart} from '../../data/cart-class.js';
import { products } from '../../data/products.js';
import { formatPrice } from '../utils/money.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions, save } from '../../data/delivery.js';
import { renderPaymentSummary } from './payment-summary.js';
export function renderOrderSummary(){
  let cartHtml = '';
  const cartCountElement = document.querySelector('.js-return-to-home-link');
  const cartCountValue = cart.cartCount();
  const todayDate = dayjs();
  cart.cartItems.forEach((cartItem)=>{
    const productId = cartItem.productId;
    let matchingItem;
  products.forEach((product)=>{
      if(product.id === productId){
        matchingItem = product;
      }
    });
    const deliveryOptionId = cartItem.deliveryOptionId
    let deliveryOption
    deliveryOptions.forEach(option=>{
      if (deliveryOptionId===option.id){
        deliveryOption = option;
        return;
      }
      
    });
    const today = dayjs();
    const deliverDate = today.add(deliveryOption.deliveryDate,'days');
    const dateString = deliverDate.format('dddd, MMMM D');
    cartHtml +=
    `     <div class="order-summary">
            <div class="cart-item-container js-cart-item-container-${matchingItem.id}">
              <div class="delivery-date">
                Delivery date: ${dateString}
              </div>

              <div class="cart-item-details-grid">
                <img class="product-image"
                  src=${matchingItem.image}>

                <div class="cart-item-details">
                  <div class="product-name js-product-name-${matchingItem.id}" data-product-id=${matchingItem.id}>
                    ${matchingItem.name}
                  </div>
                  <div class="product-price js-product-price-${matchingItem.id}">
                  ${matchingItem.price()}
                  </div>
                  <div class="product-quantity">
                    <span>
                      Quantity: <span class="quantity-label js-quantity-label-${matchingItem.id}">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary js-update-link" data-product-id=${matchingItem.id}>
                      Update
                    </span>
                    <input type="text" class ="quantity-input js-quantity-input">
                    <span class= "save-quantity-link link-primary js-save-link" data-product-id =${matchingItem.id}>
                      save
                    </span>
                    <span class="delete-quantity-link link-primary js-delete-link"data-product-id=${matchingItem.id}>
                      Delete
                    </span>
                  </div>
                </div>

                <div class="delivery-options">
                  <div class="delivery-options-title">
                    Choose a delivery option:
                  </div>
                  ${deliveryHtml(matchingItem , cartItem)}
                </div>
              </div>
            </div>
          </div>
    `;
  });
  document.querySelector('.js-checkout-cart').innerHTML = cartHtml;
  cartCountElement.innerHTML = `(${cart.cartCount()} items)`;
  function deliveryHtml (matchingItem,cartItem){
    let html = ''
    deliveryOptions.forEach(option=>{
      const today = dayjs();
      const deliverDate = today.add(option.deliveryDate,'days');
      const dateString = deliverDate.format('dddd, MMMM D');
      const deliverPrice = option.priceCents === 0 ? 'Free': formatPrice(option.priceCents);
      const isChecked = option.id === cartItem.deliveryOptionId
      html+=` 
      <div class="delivery-option js-delivery-option" data-option-id=${option.id} data-product-id = ${matchingItem.id}>
        <input type="radio" ${isChecked?'checked':''}
        class="delivery-option-input"
        name="delivery-option-${matchingItem.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${deliverPrice}-shipping
          </div>
        </div>
      </div>`
    });
      return html;
  }
  document.querySelectorAll('.js-delivery-option')
  .forEach(element=>{
    element.addEventListener('click',()=>{
    const optionId = element.dataset.optionId;
    const productId = element.dataset.productId
    cart.updateDeliveyOptionId(productId,optionId);
    save();
    renderOrderSummary();
    renderPaymentSummary();
    })
  })

  document.querySelectorAll('.js-delete-link').forEach(deleteLink=>{
  deleteLink.addEventListener('click', ()=>{
    const productId = deleteLink.dataset.productId;
    document.querySelector(`.js-cart-item-container-${productId}`).remove();
    cart.removeFromCart(productId);
    renderOrderSummary();
    renderPaymentSummary();

  })});
  document.querySelectorAll('.js-update-link').forEach(updateLink => {
    updateLink.addEventListener('click',()=>{
      const productId = updateLink.dataset.productId;
      document.querySelector(`.js-cart-item-container-${productId}`).classList.add('is-editing-quantity');
    })
  });
  document.querySelectorAll('.js-save-link').forEach(saveLink => {
    saveLink.addEventListener('click', () => {
      const productId = saveLink.dataset.productId
      const productContainer = document.querySelector(
        `.js-cart-item-container-${productId}`
      );

      const newQuantity = Number(
        productContainer.querySelector('.js-quantity-input').value
      );
      if (newQuantity <= 0 || isNaN(newQuantity)) {
        alert('enter valid number');
        return;
      }
    
      cart.updateCartQuantity(productId, newQuantity);
      productContainer.querySelector('.quantity-label').innerHTML = newQuantity;

      productContainer.classList.remove('is-editing-quantity');
      renderOrderSummary();
      renderPaymentSummary();
    });
  });
}