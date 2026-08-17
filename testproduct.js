import {Product,Appliances,Clothing} from '../../data/products.js';
describe('TEST SUITE:Product', () => {
    const productData ={
        id:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        image:'images/products/athletic-cotton-socks-6-pairs.jpg',
        name:'Black and Gray Athletic Cotton Socks - 6 Pairs',
        rating:{
            stars:4.5,
            count:87
        },
        priceCents:1090
    }
    const product = new Product(productData);
  it('should create a product with the given name,image,rating,and price', () => {
    expect(product.id).toBe('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(product.name).toBe('Black and Gray Athletic Cotton Socks - 6 Pairs');
    expect(product.priceCents).toBe(1090);
    expect(product.rating.stars).toBe(4.5);
    expect(product.rating.count).toBe(87);
  });
  it ('should provide the correct url',()=>{
    expect(product.url()).toBe('images/ratings/rating-45.png')
  })
  it ('should display no sizelink',()=>{
    expect(product.extraInfoHtml()).toBe('')
  })
});

