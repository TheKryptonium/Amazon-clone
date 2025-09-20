import {loadProductsFetch, products} from "../data/products.js";
import { renderCart} from "./checkout/orderSummary.js";
import { renderPaymentSummary} from "./checkout/paymentSummary.js";


/* new Promise((resolve)=>{//Lets us do something when the products are loaded
    loadProducts(()=>{//First step: load the products
        resolve()//Lets us go to the next step when done
    })
}).then(()=>{//Next step: render elements on the page
    renderPaymentSummary()
    renderCart()
}) */

loadProductsFetch().then(()=>{
    renderPaymentSummary()
    renderCart()
})


