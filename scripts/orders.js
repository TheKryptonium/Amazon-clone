import { renderOrders } from "./orders/ordersSummary.js"
import { loadProductsFetch } from "../data/products.js"
import renderHeader from "./utils/header.js"

loadProductsFetch().then(()=>{
    renderHeader()
    renderOrders()
})