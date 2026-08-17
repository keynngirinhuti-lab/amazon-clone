class Orders{
    orders;
     #loadOrders() {
        this.orders = JSON.parse(localStorage.getItem('orders')) || [];
    }
    constructor() {
        this.#loadOrders();
    }
    addOrder(order){
        this.orders.unshift(order);
        this.#saveToStrorage();
    }
    #saveToStrorage(){
        localStorage.setItem('oders',JSON.stringify(this.orders))
    }
}
export const order = new Orders();