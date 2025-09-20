import {cart, cartQuantity, removeFromCart, updateDeliveryOption} from '../../data/cart.js'
import {getProductById} from '../../data/products.js'
import formatCurrency from '../utils/money.js'
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'
import {deliveryOptions, getOptionById} from '../../data/deliveryOptions.js'
import { renderPaymentSummary } from './paymentSummary.js'


export function renderCart(){                    
    let cartSummaryHTML = ''

    cart.forEach((cartItem)=>{

        const matchingProduct = getProductById(cartItem.productId)

        const deliveryOption = getOptionById(cartItem.deliveryOptionId)
        
        const deliveryDate = dayjs().
                            add(deliveryOption.deliveryDate, 'days').
                            format('dddd, MMMM D')


        cartSummaryHTML+=`
            <div class="cart-item-container js-cart-item-container-${matchingProduct.id}">
                <div class="delivery-date">
                Delivery date: ${deliveryDate}
                </div>

                <div class="cart-item-details-grid">
                <img class="product-image"
                    src=${matchingProduct.image}>

                <div class="cart-item-details">
                    <div class="product-name">
                        ${matchingProduct.name}
                    </div>
                    <div class="product-price">
                    ${matchingProduct.getPrice()}
                    </div>
                    <div class="product-quantity">
                    <span>
                        Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="update-quantity-link link-primary">
                        Update
                    </span>
                    <span class="delete-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                        Delete
                    </span>
                    </div>
                </div>

                <div class="delivery-options">
                    <div class="delivery-options-title">
                    Choose a delivery option:
                    </div>
                    ${deliveryOptionsHTML(matchingProduct, cartItem)}
                </div>
                </div>
            </div>
        `
    })


    function deliveryOptionsHTML(product, cartItem){

        let html = ''

        deliveryOptions.forEach((option)=>{

            let deliveryPrice = option.priceCents === 0 ? 'FREE' : `$${formatCurrency(option.priceCents)}`

            let isChecked = (option.id===cartItem.deliveryOptionId)

            html +=
                `<div class="delivery-option"
                data-product-id=${product.id} 
                data-delivery-option-id=${option.id}>
                    <input type="radio" 
                        ${isChecked ? 'checked' : ''}
                        class="delivery-option-input"
                        name="delivery-option-${product.id}">
                    <div>
                        <div class="delivery-option-date">
                            ${dayjs().add(option.deliveryDate, 'days').format('dddd, MMMM D')}
                        </div>
                        <div class="delivery-option-price">
                            ${deliveryPrice} - Shipping
                        </div>
                    </div>
                </div>`
            
        })

        return html

    }


    document.querySelector('.order-summary').innerHTML = cartSummaryHTML

    document.querySelector('.return-to-home-link').innerText = `${cartQuantity} items`

    document.querySelectorAll('.delete-quantity-link').
    forEach((link)=>{
        link.addEventListener('click', ()=>{
            const productId = link.dataset.productId
            removeFromCart(productId)
            renderCart()
            renderPaymentSummary()
        })
    })


    document.querySelectorAll('.delivery-option').
    forEach((element)=>{
        element.addEventListener('click', ()=>{
            const {productId, deliveryOptionId} = element.dataset
            updateDeliveryOption(productId, deliveryOptionId)
            renderCart()
            renderPaymentSummary()
        })
    })
}

