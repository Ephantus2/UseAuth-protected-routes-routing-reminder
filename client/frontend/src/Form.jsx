import React from 'react'
import { useState } from 'react'

const Form = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});

    function handleSubmit(e){
       e.preventDefault()

       let newError = {}
       const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
       const hasUppercase = /[A-Z]/;
       const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;

       if(email.trim() === ""){
          newError.email = "Email cannot be blank"
          setErrors(newError)
          console.log("errors", errors)
          console.log(newError)
          return
       }
       if(!emailRegex.test(email)){
        newError.email = 'invalid email format'
        setErrors(newError)
        return
       }
       if(password.trim() === ""){
          newError.password = "Password cannot be blank"
          setErrors(newError)
          return
       }

       if(password.length < 8){
        newError.password = "Password must be atleast 8 characters"
        setErrors(newError)
        return
       }

       if(!hasUppercase.test(password)){
        newError.password  = "Password must a capital letter"
        setErrors(newError)
        return
       }

       if(!hasSpecialChar.test(password)){
        newError.password = "password MUST contain a special character"
        setErrors(newError)
        return
       }

       setErrors({})
       alert(`email: ${email}
        password: ${password}`)



    }

  return (
      <form onSubmit={handleSubmit}>
        <input value={email} onChange={(e) => setEmail(e.target.value)}/>
        { errors.email && <p style={{color: "red"}}>{errors.email}</p>}
        <input type='password' value={password} onChange={(e) => setPassword(e.target.value)}/>
        { errors.password && <p style={{color: "red"}}>{errors.password}</p>}
        <button type='submit'>submit</button>
      </form>
  )
}

export default Form