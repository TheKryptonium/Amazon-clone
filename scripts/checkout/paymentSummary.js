import {cart, cartQuantity} from "../../data/cart.js";
import { getProductById } from "../../data/products.js";
import { getOptionById } from "../../data/deliveryOptions.js";
import { addOrder } from "../../data/order.js";
import formatCurrency from "../utils/money.js";

export function renderPaymentSummary(){
    let totalProductsCents = 0
    let totalShippingCents = 0

    cart.forEach((cartItem)=>{
        const product = getProductById(cartItem.productId)
        const deliveryOption = getOptionById(cartItem.deliveryOptionId)

        totalProductsCents += product.priceCents * cartItem.quantity
        totalShippingCents += deliveryOption.priceCents
    })

    const totalBeforeTaxCents = totalProductsCents + totalShippingCents
    const taxCents = totalBeforeTaxCents * 0.1
    const totalCents = totalBeforeTaxCents + taxCents

    const paymentSummaryHTML = `
    <div class="payment-summary-title">
        Order Summary
    </div>

    <div class="payment-summary-row">
        <div>Items (${cartQuantity}):</div>
        <div class="payment-summary-money">$${formatCurrency(totalProductsCents)}</div>
    </div>

    <div class="payment-summary-row">
        <div>Shipping &amp; handling:</div>
        <div class="payment-summary-money">$${formatCurrency(totalShippingCents)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
        <div>Total before tax:</div>
        <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
    </div>

    <div class="payment-summary-row">
        <div>Estimated tax (10%):</div>
        <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
    </div>

    <div class="payment-summary-row total-row">
        <div>Order total:</div>
        <div class="payment-summary-money">$${formatCurrency(totalCents)}</div>
    </div>

    <button class="place-order-button button-primary">
        Place your order
    </button>`

    document.querySelector('.payment-summary').innerHTML = paymentSummaryHTML

    document.querySelector('.place-order-button').addEventListener('click',async ()=>{
        try{
            const response = await fetch('https://supersimplebackend.dev/orders', {
            method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                }, 
                body: JSON.stringify({cart: cart})
            })

            const order = await response.json()
            addOrder(order)
        }catch(error){
            console.log('Error placing order. Try again!')
        }

        window.location.href = 'orders.html'
    })
}