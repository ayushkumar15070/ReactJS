function Son(props){
  return (
    <div style={{backgroundColor:"lightgreen"}}>
       <h2>Son</h2>
       <div>{props.children}</div>
    </div>
  );
}

function Daughter(props){
  const {brand, model} = props;

  return(
    <div style={{backgroundColor:'lightblue'}}>
      <h2>Daughter</h2>
      <div>{props.children}</div>
    </div>
  )
}

function Parent(prosps){
  return (
    <div>
      <h1>My two children</h1>
      <Son>
        <p>This is something</p>
      </Son>
      <Daughter> 
        <p>This is something</p>
      </Daughter>
    </div>
  )
}
const App = () => {
  return (
    <div>
     <Parent/>
    </div>
  )
}

export default App
