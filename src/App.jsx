import { useState } from "react"


const App=()=>{
  const [count,setCount]=useState(0)
  const onIncrease=()=>{
    setCount(prev=>prev+1)
  }
  const onDecrease=()=>{
    setCount(prev=>prev-1)
  }
  return(
    <div>
      <h1>Counter</h1>
      <p >The count is : {count}</p>
      <button onClick={onIncrease}>+</button>
      <button onClick={onDecrease}>-</button>
    </div>
  )
}


export default App