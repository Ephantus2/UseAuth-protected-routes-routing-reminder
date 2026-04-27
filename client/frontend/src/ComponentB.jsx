import CompotentC from "./ComponentC"

const CompotentB = (props) => {
  return (
    <div className="component">
        <h1>Component B</h1>
        <p>{`hello ${props.user}`}</p>
        <CompotentC user={props.user}/>
    </div>
  )
}

export default CompotentB