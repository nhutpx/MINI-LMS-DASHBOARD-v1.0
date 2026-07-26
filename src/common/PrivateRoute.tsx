import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../hooks/reduxHooks";

export default function PrivateRoute(){
    const isLoggedIn = useAppSelector((state)=>state.auth.isLoggeIn)

    if(!isLoggedIn){
        return <Navigate to='/login' replace/>
    }

    return <Outlet/>
}