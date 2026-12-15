"use client"
import { useState } from "react";

export default function Counter(){
    const [count, setCount] = useState(0);
    return(
        <div>
            <p>Count:{count}</p>
            <button className="px-5 bg-red-500 hover:bg-red-600 cursor-pointer" onClick={()=> setCount(count + 1)}> Increment</button>
        </div>
    )
}