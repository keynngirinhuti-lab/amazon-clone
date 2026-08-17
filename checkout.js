import{ renderOrderSummary} from './checkout/order-summary.js';
import { renderPaymentSummary } from './checkout/payment-summary.js';
import { loadProductFetch } from '../data/products.js';
import '../data/products.js'
async function loadCart (){
    try{
        /*
        throw{
            mistake:'error',
            quantity:2
        }
        */
        await loadProductFetch();

    }
   catch (error){

    console.log('error');

   }

    renderOrderSummary();
    renderPaymentSummary();
}
loadCart();

