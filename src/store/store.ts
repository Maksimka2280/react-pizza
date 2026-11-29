import { configureStore } from "@reduxjs/toolkit";
import userSlice, { JWT_PERESI_STATE } from './user.slice.ts'
import { saveState } from "./storage.ts";
import cartReducer from "./cart.slice";



export const store = configureStore({
    reducer: {
       user: userSlice,
       cart: cartReducer,
   
    }

});

store.subscribe(() => {
    const { jwt, profile } = store.getState().user;
    saveState({ jwt, profile }, JWT_PERESI_STATE)
})



export type RootState = ReturnType<typeof store.getState>;
export type typeAppDispatch = typeof store.dispatch;

export default store