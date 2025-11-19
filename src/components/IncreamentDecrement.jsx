import React from 'react';
import { useState } from 'react';
const IncreamentDecrement = () => {
  const  [count,setCount]=useState(0);
  return (
  
      <div className="mt-10 border justify-center px-4 py-3 items-center w-96 h-96">
        <div className="py-3 px-4 border rounded-md">{count}</div>
        <div className="py-3 px-4 mt-2 border rounded-md">
          <button onClick={() => setCount(count + 1)}>Increment</button>
        </div>
        <div className="py-3 mt-2 px-4 border  rounded-md">
          <button onClick={() => setCount(count -1)}>Decrement</button>
        </div>
        <div className="py-3 mt-2 px-4 border rounded-md">
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>
   
  );
}

export default IncreamentDecrement;
