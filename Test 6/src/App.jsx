import { useEffect, useState } from "react";

function App() {
  const [name, setName] = useState("")
  const [great, setGreat] = useState("Hello! ")
  useEffect(() =>{
    if (name.trim() === "") {
      document.title = "Welcome";
    }else{
      document.title = `${great}${name}`;    
    }
  },[{name, great}])
  return (
    <div>
      <div>
        <h1>Enter Your Name</h1>
        <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        
        />
        <h1>Choose a Great</h1>
        <input 
        type="text"
        value={great}
        onChange={(e) => setGreat(e.target.value)}
         />
      </div>
    </div>
  );
}

export default App;