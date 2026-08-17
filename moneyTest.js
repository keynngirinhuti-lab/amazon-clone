import {formatPrice} from '../scripts/utils/money.js';
if (formatPrice(2000.5) !== '$20.01'){
  console.error('formatPrice is not working correctly');
} else {
  console.log('formatPrice is working correctly');
}
