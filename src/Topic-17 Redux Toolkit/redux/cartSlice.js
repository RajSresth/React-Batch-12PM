import {createSlice} from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: []
    },
    reducers: {
        addItem: (state,action) => {
            console.log("action:",action)
        },
        removeItem: (state,action) => {},
        clearCart: (state,action) => {}
    }
});