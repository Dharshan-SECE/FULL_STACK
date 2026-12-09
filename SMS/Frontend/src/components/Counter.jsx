import { useState } from "react";
import { Button } from "./ui/button";

function Counter(){
    let [count, setCount] = useState(0);
    return(
        <div className="flex flex-col items-center rounded-full bg-green-500 p-4 m-4">
            <h2>
                Counter APP
            </h2>
            <p>
                Count: {count}
            </p>
            <Button onClick={() => setCount(count + 1) }>
                Increment
            </Button>
            <Button onClick ={()=>setCount(count - 1)}>
                Decrement
            </Button>
        </div>
        
    
    )
}
                

export default Counter