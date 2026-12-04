import { useState } from "react"

function Football(){
  const shot = (a, b) => {
    // alert(a)
    alert(b.type)
  }

  return (
    <div>
      <button onClick={(event) => shot("Goal", event)}>Take a shot</button>
      
    </div>
  )
}

// React forms
// This is normal form 
function Myform(){
  return (

    <>
    <form>
      <label>
        Enter your name:
        <input type="text" />
      </label>
    </form>
    </>
  )
}


// This if react js form 

function Myanotherform(){
  const [name, setName] = useState("Ayush")

  const handlechange = (e) => {
    setName(e.target.value)
  }


  return (
    <>
    <form>
      <label>Enter your name:
        <input type="text" value={name} onChange={handlechange} />
      </label>
      <p>Current value is: {name}</p>
    </form>
    </>
  )
}


const App = () => {
  return (
    <div>
      <Football/>
      <Myform/>
      <Myanotherform />

      
    </div>
  )
}

export default App
