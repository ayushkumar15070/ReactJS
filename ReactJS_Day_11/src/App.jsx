import { useState } from "react";

function Football() {
  const shot = (a, b) => {
    // alert(a)
    alert(b.type);
  };

  return (
    <div>
      <button onClick={(event) => shot("Goal", event)}>Take a shot</button>
    </div>
  );
}

// React forms
// This is normal form
function Myform() {
  return (
    <>
      <form>
        <label>
          Enter your name:
          <input type="text" />
        </label>
      </form>
    </>
  );
}

// This if react js form

function Myanotherform() {
  const [name, setName] = useState("Ayush");

  const handlechange = (e) => {
    setName(e.target.value);
  };

  return (
    <>
      <form>
        <label>
          Enter your name:
          <input type="text" value={name} onChange={handlechange} />
        </label>
        <p>Current value is: {name}</p>
      </form>
    </>
  );
}

// React submit form

function Myonemoreform() {
  const [anothername, setAnothername] = useState("");

  const handleanotherchange = (e) => {
    setAnothername(e.target.value);
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    alert(anothername);
  };

  return (
    <>
      <form onSubmit={handlesubmit}>
        <label>
          Enter your name:
          <input
            type="text"
            value={anothername}
            onChange={handleanotherchange}
          />
        </label>
        <input type="submit" />
        <p>You wrote this thing: {anothername}</p>
      </form>
    </>
  );
}

// Textarea

function Mytext() {
  const [mytxt, SetMytxt] = useState("");

  function handlethechange(e) {
    SetMytxt(e.target.value);
  }

  return (
    <>
      <form>
        <label>
          Write here:
          <textarea value={mytxt} onChange={handlethechange} />
        </label>

        <p>the text is: {mytxt}</p>
      </form>
    </>
  );
}


const App = () => {
  return (
    <div>
      <Football />
      <Myform />
      <Myanotherform />
      <Myonemoreform />
      <Mytext />
    </div>
  );
};

export default App;
