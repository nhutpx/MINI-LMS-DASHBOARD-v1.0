import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { User } from "../../types/course";

interface AuthState{
    isLoggeIn:boolean
    user: User | null
}

const initialState:AuthState={
    isLoggeIn: false,
    user:null,
}

const authSlice = createSlice({
    name:'auth',
    initialState, 
    reducers:{
        loginSuccess: (state, action:PayloadAction<User>)=>{
            state.user=action.payload
            state.isLoggeIn=true
        },
        logout:(state)=>{
            state.user=null
            state.isLoggeIn=false
        }
    }
})

export const {loginSuccess, logout } = authSlice.actions
export default authSlice.reducer

