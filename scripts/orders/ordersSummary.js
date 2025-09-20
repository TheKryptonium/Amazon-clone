import {orders} from '../../data/order.js'
import {getProductById} from '../../data/products.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import formatCurrency from '../utils/money.js'


function renderOrderItems(order){
    let orderItemsHTML = ''

    order.products.forEach((orderItem)=>{
        console.log(orderItem.productId)        
        const matchingProduct = getProductById(orderItem.productId)
        console.log(matchingProduct)
        
        orderItemsHTML+=
        `<div class="product-image-container">
            <img src=${matchingProduct.image}>
        </div>

        <div class="product-details">
            <div class="product-name">
            ${matchingProduct.name}
            </div>
            <div class="product-delivery-date">
            Arriving on: ${dayjs(orderItem.estimatedDeliveryTime).format('MMMM D')}
            </div>
            <div class="product-quantity">
            Quantity: ${orderItem.quantity}
            </div>
            <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
            </button>
        </div>

        <div class="product-actions">
            <a href="tracking.html?productid=${orderItem.productId}&orderid=${order.id}">
            <button class="track-package-button button-secondary">
                Track package
            </button>
            </a>
        </div>`
    })

    return orderItemsHTML
}

export function renderOrders(){
    let ordersHTML =''

    orders.forEach((order)=>{
        ordersHTML += 
        `<div class="order-container">
            <div class="order-header">
                <div class="order-header-left-section">
                    <div class="order-date">
                        <div class="order-header-label">Order Placed:</div>
                        <div>${dayjs(order.orderTime).format('MMMM D')}</div>
                    </div>
                    <div class="order-total">
                        <div class="order-header-label">Total:</div>
                        <div>$${formatCurrency(order.totalCostCents)}</div>
                    </div>
                </div>

                <div class="order-header-right-section">
                    <div class="order-header-label">Order ID:</div>
                    <div>${order.id}</div>
                </div>

                <div class="order-details-grid">
                    ${renderOrderItems(order)}
                </div>
            </div>
        </div>`
    })

    document.querySelector('.orders-grid').innerHTML = ordersHTML
}