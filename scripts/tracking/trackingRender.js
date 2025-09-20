import { getProductById} from "../../data/products.js"
import { getOrderItemById } from "../../data/order.js"
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'


export function renderTracking(){
    const orderid = new URL(window.location.href).searchParams.get('orderid')
    const productid = new URL(window.location.href).searchParams.get('productid')

    let product = (getOrderItemById(orderid, productid))
    let matchingProduct = getProductById(productid)   
    
    let trackingHTML = `<div class="order-tracking">
        <a class="back-to-orders-link link-primary" href="orders.html">
            View all orders
        </a>

        <div class="delivery-date">
            Arriving on ${dayjs(product.estimatedDeliveryTime).format('dddd MMMM, D')}
        </div>

        <div class="product-info">
            ${matchingProduct.name}
        </div>

        <div class="product-info">
            Quantity: ${product.quantity}
        </div>

        <img class="product-image" src=${matchingProduct.image}>

        <div class="progress-labels-container">
            <div class="progress-label">
                Preparing
            </div>
            <div class="progress-label current-status">
                Shipped
            </div>
            <div class="progress-label">
                Delivered
            </div>
        </div>

        <div class="progress-bar-container">
            <div class="progress-bar"></div>
        </div>
    </div>`

    document.querySelector('.main').innerHTML= trackingHTML
}