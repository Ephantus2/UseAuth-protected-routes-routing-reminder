import CompotentD from "./ComponentD"


const CompotentC = (props) => {
  return (
    <div className="component">
        <h1>Component C</h1>
        <p>{`hello ${props.user}`}</p>
        <CompotentD user={props.user}/>
    </div>
  )
}

export default CompotentC