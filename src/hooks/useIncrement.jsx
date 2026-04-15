import { useState } from "react";

export function useIncrement(base = 0 , max = Infinity , min = -Infinity){
    const [state , setState] = useState(base)

    return {count : state , 
        increment : () => {setState(i => i < max ? i + 1 : i)} ,
        decrement : () =>setState( i => i > min ? i - 1 : i)
    }        
}