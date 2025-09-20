import {products, loadProductsFetch} from '../data/products.js'
import {cartQuantity, addToCart} from '../data/cart.js'
import renderHeader from './utils/header.js'


function renderProducts(productList){
    let productsHTML = ' '
    document.querySelector('.products-grid').innerHTML = ''


    productList.forEach((product)=>{
    productsHTML += `        
        <div class="product-container">
            <div class="product-image-container">
            <img class="product-image"
                src=${product.image}>
            </div>

            <div class="product-name limit-text-to-2-lines">
            ${product.name}
            </div>

            <div class="product-rating-container">
            <img class="product-rating-stars"
                src="${product.getStarsUrl()}">
            <div class="product-rating-count link-primary">
                ${product.rating.count}
            </div>
            </div>

            <div class="product-price">
                ${product.getPrice()}
            </div>

            <div class="product-quantity-container">
                <select class="product-quantity-selector">
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>

            ${product.extraInfoHTML() || ''}

            <div class="product-spacer"></div>

            <div class="added-to-cart">
                <img src="images/icons/checkmark.png">
            Added
            </div>

            <button class="add-to-cart-button button-primary" data-quantity='' data-product-id="${product.id}">
            Add to Cart
            </button>
        </div>`
    })

    document.querySelector('.products-grid').innerHTML += productsHTML


    document.querySelectorAll('.product-quantity-selector').forEach((select)=>{
        select.addEventListener('change', (event)=>{
            const button = event.target.parentElement.parentElement.querySelector('.add-to-cart-button')
            button.dataset.quantity = parseInt(event.target.value) 
        })
    })


    document.querySelector('.cart-quantity').innerText=cartQuantity

    document.querySelectorAll(' .add-to-cart-button').forEach((button)=>{
        button.addEventListener('click', ()=>{
            const productId = button.dataset.productId
            const quantity = Number(button.dataset.quantity)
            addToCart(productId, quantity)    
        })
    })
}

loadProductsFetch().then(()=>{
    renderHeader()
    renderProducts(products)
    
    let results = []
    let searchTerm = ''

    document.querySelector('.search-bar').addEventListener('keypress', (event)=>{
        if(event.key==='Enter'){
            searchTerm = event.target.value.toLowerCase()
            document.querySelector('.products-grid').innerHTML = ` `
            event.target.value=''
            
            products.forEach((product)=>{
                if(product.keywords.find(keyword=>keyword===searchTerm)){
                    results.push(product)
                }
            })
            renderProducts((results.length>0)?results:products)
            results = []
        }
    })
    

})