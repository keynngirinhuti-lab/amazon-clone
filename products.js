import { formatPrice } from "../scripts/utils/money.js";
export class Product{
  id;
  image;
  name;
  rating;
  priceCents;
  constructor(productData){
    this.id = productData.id;
    this.image = productData.image;
    this.name = productData.name;
    this.rating = productData.rating;
    this.priceCents = productData.priceCents;
  }
  url(){
    return `images/ratings/rating-${Math.round(this.rating.stars * 10)}.png`
  }
  price(){
    return `${formatPrice(this.priceCents)}`
  }
  extraInfoHtml(){
    return '';
  }
}
export class Clothing extends Product{
  sizeChartLink;
  constructor(productData){
    super(productData);
    this.sizeChartLink = productData.sizeChartLink;
  }
  extraInfoHtml(){
    return `<div class="size-chart-link">
              <a href="${this.sizeChartLink}" target="_blank">Size Chart</a>
            </div>`
  }
}
export class Appliances extends Product{
  instructionLink;
  warrantyLink;
  constructor(productData){
    super(productData);
    this.instructionLink = productData.instructionLink;
    this.warrantyLink = productData.warrantyLink;
  }
  extraInfoHtml(){
    return `<div class="appliance-links">
              <a href="${this.instructionLink}" target="_blank">Instructions</a>
            </div>
            <div class="appliance-links">
              <a href="${this.warrantyLink}" target="_blank">Warranty</a>
            </div>`
  }
}
export let products =[];
export async function loadProductFetch() {
  const response = await fetch('https://supersimplebackend.dev/products');
  const productData = await response.json();

  products = productData.map((productData) => {
    if (productData.type === 'clothing') {
      return new Clothing(productData);
    } else if (productData.type === 'appliances') {
      return new Appliances(productData);
    } else {
      return new Product(productData);
    }
  });
}
/*
export function loadProducts(fun){
const xhr = new XMLHttpRequest();
xhr.addEventListener('load',()=>{
  products =JSON.parse(xhr.response).map(
  (productData)=>{
    if(productData.type === "clothing"){
      return new Clothing(productData);
    } else if(productData.type === "appliances"){
      return new Appliances(productData);
    } else {
      return new Product(productData);
    }
  }
  
);
fun();
})
xhr.open('GET','https://supersimplebackend.dev/products');
xhr.send();
};

*/
