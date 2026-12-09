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

function Checkbox(){
  const [inputs, setinputs] = useState({});

  const handlethechange = (e) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? target.checked : target.value;

    const name = target.name;

    setinputs(values => ({...values, [name]:value}));
  }

  const handlethesubmit = (event) => {
    let fillings = '';
    if (inputs.tomato) fillings += 'tomato';
    if (inputs.onion) {
      if (inputs.tomato) fillings += 'and';
      fillings += 'onion';
    }
    if (fillings == '') fillings = 'no fillings';
    alert(`${inputs.firstname} wants a burger with ${fillings}`);
    event.preventDefault();

  };

  return (
    <form onSubmit={handlethesubmit}>
      <label>My name is:
      <input 
        type="text" 
        name="firstname" 
        value={inputs.firstname} 
        onChange={handlethechange}
      />
      </label>

      <p>I want a burger with:</p>
      <label>Tomato:
      <input 
        type="checkbox" 
        name="tomato" 
        checked={inputs.tomato} 
        onChange={handlethechange}
      />
      </label>
      <label>Onion:
        <input 
          type="checkbox" 
          name="onion" 
          checked={inputs.onion} 
          onChange={handlethechange}
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  )
}
const App = () => {
  return (
    <div>
        <h1>Hello</h1>
        <Myform />
        <Anotherform />
        <Checkbox />
    </div>
  )
}

export default App
