//Action: add to cart and remove from cart
//state (items[], totalAmount, totalQty)
//reducer (cartSlice)

import { CartInfer } from "@/lib/cart/cart-type";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ItemInfer extends CartInfer{
    quantity: number,
    totalPrice: number
}

type CartItemType = {
   totalAmount:number,
    totalQuantity: number,
    items : ItemInfer[]
}

//initialize state
const initialState:CartItemType = {
    totalAmount: 0,
    totalQuantity: 0,
    items:[]
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers:{
        //contain actions
        addToCart: (state, action: PayloadAction<CartInfer>) =>{
            //payloadaction: catch value in browser temporary
            //logic to process the addtocart action
            //new items, existingitem
            const newItem = action.payload;
            const existingitem = state.items.find(
                (item:CartInfer) => item.id === newItem.id 
            ); //return: true/false

            state.totalQuantity ++;
            state.totalAmount += newItem.price;

            //check if the item is existing so we will increase only total amount and total quantity

            if(!existingitem){
                //add new item into items in state
                state.items.push({
                    id: newItem.id,
                    title: newItem.title,
                    image: newItem.image,
                    price: newItem.price,
                    category: newItem.category,
                    description: newItem.description,
                    quantity:1,
                    totalPrice: newItem.price
                })
            }else{
                existingitem.quantity++;
                existingitem.totalPrice += state.totalAmount; //totalPrice
            }

        },
        removeFromCart: (state,action:PayloadAction<number>) =>{
            //check existing items
            const id = action.payload
            const existingitem = state.items.find(
                (item: CartInfer) => item.id === id
            );
            if(existingitem){
                state.totalQuantity--;
                state.totalAmount -= existingitem.price;

                if(existingitem.quantity === 1){
                    state.items = state.items.filter(
                        (item:CartInfer) => item.id !==id
                    );
                }else{
                    existingitem.quantity--;
                    existingitem.totalPrice -= existingitem.price;
                }
            }
            
        }
    }
})

export const {
    addToCart,
    removeFromCart
}= cartSlice.actions;

export default cartSlice.reducer;  