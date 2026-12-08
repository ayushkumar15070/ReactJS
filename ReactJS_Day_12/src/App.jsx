import { useState } from "react"

function Myform(){
  const [mycar, SetMycar] = useState("Volvo")

  const handlechange = (event) => {
    SetMycar(event.target.value)
  }

  return (
    <>
    <div>
      <select value={mycar} onChange={handlechange}>
        <option value="Ford">Ford</option>
        <option value="Mercedes">Mercedes</option>
        <option value="BMW">BMW</option>
      </select>
    </div>
    </>
  )
}


// react multiple inputs
function Anotherform(){
  const [inputs, setInputs] = useState({})

  const handleanotherchange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setInputs(values => ({...values, [name]:value}));
  }

  return (
    <>
    <form>
      <label>First name:
        <input
         type="text" 
         name = "firstname" 
         value={inputs.firstname}  
         onChange={handleanotherchange} 
         />
      </label>
      <label>Last name:
        <input type="text"
        name="lastname"
        value={inputs.lastname} 
        onChange={handleanotherchange} 
        />
      </label>
      <p>Current values: {inputs.firstname} {inputs.lastname}</p>
    </form>
    </>
  )
}

const App = () => {
  return (
    <div>
        <h1>Hello</h1>
        <Myform />
        <Anotherform />
    </div>
  )
}

export default App
