export const orders = JSON.parse(localStorage.getItem('orders'))|| []

export function addOrder(order){
    orders.unshift(order)
    localStorage.setItem('orders', JSON.stringify(orders))
}


export function getOrderItemById(orderId, productId){
    const order = orders.find(order=>order.id === orderId)
    return order.products.find(product=>product.productId===productId)
}
