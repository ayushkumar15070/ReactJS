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


const App = () => {
  return (
    <div>
      <Football/>

      
    </div>
  )
}

export default App
