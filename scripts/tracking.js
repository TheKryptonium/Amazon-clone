import renderHeader from "./utils/header.js"
import {loadProductsFetch } from "../data/products.js"
import { renderTracking } from "./tracking/trackingRender.js"

loadProductsFetch().then(()=>{
    renderHeader()
    renderTracking()
})