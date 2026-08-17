export let deliveryOptions =JSON.parse(localStorage.getItem('deliveryoptions')) || [
    {
        id:'1',
        deliveryDate:7,
        priceCents:0
    },
    {
        id:'2',
        deliveryDate:3,
        priceCents:499
    },
    {
        id:'3',
        deliveryDate:1,
        priceCents:999
    }
]
export function save (){
localStorage.setItem('deliveryoptions',JSON.stringify(deliveryOptions))
} 
