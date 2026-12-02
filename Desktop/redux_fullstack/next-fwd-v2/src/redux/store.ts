
import { configureStore } from '@reduxjs/toolkit'
import { counterSlice } from './features/counter/counterSlice'
import { cartSlice } from './features/cart/cartSlice'
import { ecommerceApi } from './services/ecommerce'

export const makeStore = () => {
  return configureStore({
    reducer: {
      // Register counter reducer
      [counterSlice.reducerPath]: counterSlice.reducer,

      // Register cart reducer
      [cartSlice.reducerPath]: cartSlice.reducer,

      // Register RTK Query reducer
      [ecommerceApi.reducerPath]: ecommerceApi.reducer
    },

    // Register RTK Query middleware
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(ecommerceApi.middleware)
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>

// Infer RootState and AppDispatch types
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
