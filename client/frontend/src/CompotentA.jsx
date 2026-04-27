import CompotentB from "./ComponentB"
import { useState, createContext } from "react"

export const userContext = createContext()


const CompotentA = () => {

   const [user, setUser] = useState("john")

  return (
    <div className="component">
        <h1>Component A</h1>
        <userContext.Provider value={user}>
           <CompotentB />
        </userContext.Provider>
        
    </div>
  )
}

export default CompotentA