import { useState } from "react";

const StateProcess = () => {
    
    const [update, setUpdate] = useState(0);

    const handleInc = ()=>{
        setUpdate(update+1)
    }

     const handledec = ()=>{
        setUpdate( update-1)
    }

     const handlereset = ()=>{
        setUpdate(0)
    }
  
    return (

    <>
    <div>
        <p>{update}</p>
        <button onClick={handleInc}>increment</button>
        <button onClick={handledec}>Decrement</button>
        <button onClick={handlereset}>reset</button>
    </div>
    
    </>
)
}

export default StateProcess