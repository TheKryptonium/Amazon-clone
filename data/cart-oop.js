import {products} from '../data/products.js'

function Cart(){
    return {
        cartItems: [],
        cartQuantity: 0,

        loadFromStorage(localStorageKey='cart-oop'){
            this.cartItems = JSON.parse(localStorage.getItem(localStorageKey))
            if(!this.cartItems){
                this.cartItems = []
            }
        },

        saveCartToStorage(localStorageKey){
            localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems))
        },

        updateCartQuantity(){ 
            let cartQuantity = 0
        
            this.cartItems.forEach((cartItem)=>{
                cartQuantity += cartItem.quantity
            })
            
            this.cartQuantity = cartQuantity
        
            localStorage.setItem('cartQuantity', this.cartQuantity)
        },

        addToCart(id){
            let matchingProduct

            (this.cartItems).forEach((cartItem)=>{
                if(id===cartItem.productId){
                    matchingProduct = cartItem
                }            
            })

            if(matchingProduct){
                matchingProduct.quantity++
            }else{
                this.cartItems.push({
                    productId: id,
                    quantity: 1,
                    deliveryOptionId: '1'
                })
            }

            this.saveCartToStorage()
            this.updateCartQuantity()
        },

        removeFromCart(productId){
            let newCart = []
        
            (this.cartItems).forEach((cartItem)=>{
                if(cartItem.productId!==productId){
                    newCart.push(cartItem)
                }
            })
        
            this.cartItems = newCart
        
            this.saveCartToStorage()
            this.updateCartQuantity()
        
        },

        updateDeliveryOption(productId, optionId){
            (this.cartItems).forEach((cartItem)=>{
                if(cartItem.productId===productId){
                    cartItem.deliveryOptionId = optionId
                }
            })
            this.saveCartToStorage()
            this.updateCartQuantity()
        }

    }

}

const cart = Cart('cart-oop')

cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
cart.addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
console.log(cart)
console.log(cart.cartItems)