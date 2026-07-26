import {createContext, useContext, useState, type ReactNode} from 'react';
import type {User} from '../types/course';

interface AuthContextValue {
    isLoggedIn: boolean
    user: User | null
    login: (email:string, password:string) => boolean
    logout:()=> void
}

const AuthContext=createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({children}:{children:ReactNode}){
    const [user, setUser] = useState<User | null>(null);

    const login=(email:string, password:string):boolean=>{
        if (!email || !password){return false}

        setUser({id:'u01', name:email.split('@')[0], email:email});
        return true
    }

    const logout=()=>{
        setUser(null);
    }

    const value:AuthContextValue={
        isLoggedIn: user !== null,
        user,
        login,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(){
    const context=useContext(AuthContext);
    if(!context){
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}