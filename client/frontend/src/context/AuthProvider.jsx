import React, { createContext, useState } from 'react'
import api from '../axios'

export const Auth = createContext()

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(false)

    const login = async (username, password) => {
        try{
        setLoading(true)
        const res = await api.post('/accounts/login/', {username, password}) 
        setUser(res.data)
        console.log(res.data)
        }catch(err){
            console.log(err)
        }finally{
            setLoading(false)
        }
    }

    const logout = async () => {
        try{
            const res = await api.post('/accounts/logout/') 
            setUser(null)
        }catch(err){
          console.log(err)
        }
    }
    

  return (
    <Auth.Provider value={{user, login, logout, loading}}>
        {children}
    </Auth.Provider>
  )
}

export default AuthProvider