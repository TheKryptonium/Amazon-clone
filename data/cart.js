export let cart = JSON.parse(localStorage.getItem('cart'))
export let cartQuantity = Number(localStorage.getItem('cartQuantity'))

if(!cart){
    cart = []
}

if(!cartQuantity){
    cartQuantity = 0
}

export function saveCartToStorage(){
    localStorage.setItem('cart', JSON.stringify(cart))
}

export function updateCartQuantity(){
    let cartQuantity = 0
    let displayer = document.querySelector('.cart-quantity') 

    let indicator = document.querySelector('.return-to-home-link')

    cart.forEach((cartItem)=>{
        cartQuantity += cartItem.quantity
    })

    if(displayer){
        displayer.innerText = cartQuantity
    }
    if(indicator){
        indicator.innerText = `${cartQuantity} items`
    }

    localStorage.setItem('cartQuantity', cartQuantity)
}

export function addToCart(id, quantity=1){
        let matchingProduct

        cart.forEach((cartItem)=>{
            if(id===cartItem.productId){
                matchingProduct = cartItem
            }            
        })

        if(matchingProduct){
            matchingProduct.quantity+=Number(quantity)
        }else{
            cart.push({
                productId: id,
                quantity: quantity,
                deliveryOptionId: '1'
            })
        }

        updateCartQuantity()
        saveCartToStorage()
}

export function removeFromCart(productId){
    let newCart = []

    cart.forEach((cartItem)=>{
        if(cartItem.productId!==productId){
            newCart.push(cartItem)
        }
    })

    cart = newCart

    updateCartQuantity()
    saveCartToStorage()
    
}


export function updateDeliveryOption(productId, optionId){
    cart.forEach((cartItem)=>{
        if(cartItem.productId===productId){
            cartItem.deliveryOptionId = optionId
        }
    })
    saveCartToStorage()
}