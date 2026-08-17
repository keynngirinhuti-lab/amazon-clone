import {cart} from '../../data/cart-class.js';
import { products } from '../../data/products.js';
import { formatPrice } from '../utils/money.js';
import { deliveryOptions } from '../../data/delivery.js';
import { order } from '../../data/orders.js';
export function renderPaymentSummary(){
    let paymentHtml='';
    const taxRate = (10/100);
    let total = 0;
    let shippingPrice = 0 ;
    cart.cartItems.forEach(cartItem => {
        const cartItemId = cartItem.productId;
        const cartItemDeliveryId = cartItem.deliveryOptionId;
        let deliveryOption;
        let matchingItem;
        deliveryOptions.forEach(option=>{
            if (cartItemDeliveryId===option.id){
                deliveryOption = option;
                return;
            }
        })
        products.forEach(product => {
            if (cartItemId===product.id){
                matchingItem = product
                return;
            }
        });
        total += cartItem.quantity*matchingItem.priceCents;
        shippingPrice += deliveryOption.priceCents;
        });
        const amountBeforeTax = total+shippingPrice;
        const interest = Math.round(amountBeforeTax * taxRate);
        const amountAfterTax = interest+amountBeforeTax
        paymentHtml +=`
          <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (${cart.cartCount()}):</div>
            <div class="payment-summary-money">${formatPrice(total)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">${formatPrice(shippingPrice)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">${formatPrice(amountBeforeTax)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">${formatPrice(interest)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">${formatPrice(amountAfterTax)}</div>
          </div>

          <button class="place-order-button button-primary js-place-order">
            Place your order
          </button>
        `
    
    document.querySelector('.js-payement-summary').innerHTML=paymentHtml;
    document.querySelector('.js-place-order')
    .addEventListener('click',async ()=>{

      try{

        const response = await fetch('https://supersimplebackend.dev/orders',{
          method:'POST',
          headers:{
            'Content-Type':'Application/json'
          },
          body:{
            cart:JSON.stringify(cart.cartItems)
          }
        });
        const data = await response.json();
        order.addOrder(data)

      }

      catch (error){

        console.log('Error.Please refresh the page');

      }

      window.location.href = 'orders.html'
    })
}