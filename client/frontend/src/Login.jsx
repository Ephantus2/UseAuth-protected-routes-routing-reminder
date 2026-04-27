
import { useState } from 'react'
import { UseAuth } from './context/Auth'


const Login = () => {
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const {login, loading, logout} = UseAuth()

    const handleFormData = (e) => {
        return setFormData({...formData, [e.target.name]: e.target.value})
    }

    const handleLogin = (e) => {
        e.preventDefault()
      login(formData.username, formData.password)
    }
  return (
    <>
    <form onSubmit={handleLogin}>
        <input value={formData.username} placeholder='username' name='username' onChange={(e) => handleFormData(e)} />
        <input type='password' value={formData.password} placeholder='password' name='password' onChange={(e) => handleFormData(e)} />
        <button type='submit'>{loading ? "Logging in..." : "Login"}</button>

        <button onClick={logout}>Logout</button>
    </form>
     
    </>
    
  )
}

export default Login