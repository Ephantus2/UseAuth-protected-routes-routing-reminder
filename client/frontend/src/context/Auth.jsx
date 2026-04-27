import React, { useContext } from 'react'
import { Auth } from './AuthProvider'

export const UseAuth = () => {
  return useContext(Auth)
}

