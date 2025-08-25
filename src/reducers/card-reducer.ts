import { db } from "../data/db";
import type { CartItem, Guitar } from "../types";

export type CartActions = 
    { type : 'add-to-cart', payload : {item: Guitar}} |
    { type : 'remove-from-cart', payload : {id: Guitar['id']}} |
    { type : 'decrease-quantity', payload : {id: Guitar['id']}} |
    { type : 'increase-quantity', payload : {id: Guitar['id']}} |
    { type : 'clear-cart'}

export type CartState = {
    data: Guitar[]
    cart: CartItem[]
}

const initialCart = () : CartItem[] => {
const localStorageCart = localStorage.getItem('cart')
return localStorageCart ? JSON.parse(localStorageCart) : []
}

export const initialState : CartState = {
    data : db,
    cart : initialCart()
}

const MAX_ITEMS = 5

export const cartReducer = ( state: CartState, action: CartActions ) => {
    if(action.type === 'add-to-cart'){
        const itemExists = state.cart.findIndex((guitar) => guitar.id === action.payload.item.id)
        
        let updateCart : CartItem[] = []

        if(itemExists >= 0){
           if(state.cart[itemExists].cantidad >= MAX_ITEMS) {
            return state   
           }

           updateCart = state.cart.map(item =>
           item.id === action.payload.item.id
           ? { ...item, cantidad: item.cantidad + 1 }
           : item
           )
    
        }else{
          const newItem : CartItem = {...action.payload.item ,cantidad : 1}
          updateCart = [...state.cart, newItem]
        }
        return {
            ...state,
            cart: updateCart
        }
    }

    if(action.type === 'remove-from-cart'){

        const deleteCart = state.cart.filter((item) => { return item.id !== action.payload.id})

        return {
            ...state,
            cart : deleteCart
        }
    }

    if(action.type === 'decrease-quantity'){

        const udpdateCart = state.cart.map((item) => {
          if(item.id === action.payload.id && item.cantidad > 0){
            return {
              ...item,
              cantidad: item.cantidad - 1
            }
          }
          return item
        })

        return {
            ...state,
            cart : udpdateCart
        }
    }

    if(action.type === 'increase-quantity'){

         const updateCart = state.cart.map( item => {
          if(item.id === action.payload.id && item.cantidad < MAX_ITEMS){
            return {
              ...item,
              cantidad: item.cantidad + 1
            }
          }
          return item
        })
    
        return {
            ...state,
            cart : updateCart

        }
    }

    if(action.type === 'clear-cart'){

        return {
            ...state,
            cart:[]
        }
    }

    return state

}