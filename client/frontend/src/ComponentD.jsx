import { useContext } from "react"
import { userContext } from "./CompotentA"

const CompotentD = () => {
   const user = useContext(userContext)

  return (
    <div className="component">
        <h1>Component D</h1>
        <p>{`hello ${user}`}</p>
    </div>
  )
}

export default CompotentD