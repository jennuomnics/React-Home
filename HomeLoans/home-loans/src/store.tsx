import { configureStore } from "@reduxjs/toolkit";


import cartSlice from './Slices/cartSlice'



import mapSlice from './Slices/mapStore'
import propertyReducer from "./Slices/propertySlice";



const store = configureStore({
    reducer:{
     
      cart:cartSlice,
      maps:mapSlice,
       property: propertyReducer,
    }
})


export type AppDispatch = typeof store.dispatch
export type RootState = ReturnType<typeof store.getState>

export type Appstore = typeof store



export default store;