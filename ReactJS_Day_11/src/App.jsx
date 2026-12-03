import { useState } from "react"
import "./Changecss.css"

function Football(){
  const shot = () => {
  
  }

  // let truen = false;
  // const makeittrue = () => {
  //   truen = true;
  // }

  const [truen, Settruen] = useState(false);

  return (
    <div>
      <h1 className={`${truen ? 'blue' : 'black'}`}>Hello everyone</h1>
      <button onClick={() => {Settruen(true)}}>Take a shot</button>
    </div>
  )
}


const App = () => {
  return (
    <div>
      <Football/>

      
    </div>
  )
}

export default App
