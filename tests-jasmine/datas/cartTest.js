import {cart, addToCart} from '../../scripts/data/cart.js';

describe('Cart functionality', ()=>{
    it('Should add items to the cart', ()=>{
        const initialCartLength = cart.length;
        addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
        expect(cart.length).toEqual(initialCartLength + 1);
    });

})