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
const App = () => {
  return (
    <div>
        <h1>Hello</h1>
        <Myform />
    </div>
  )
}

export default App
