/**
 * @params (string) placeholder
 * @params (string) value
 * @params {(s :string) => void)} onChange
 */

import { forwardRef, useId  } from "react"

/** */
export const Input = forwardRef( 
    function Input({label , value , onChange , placeholder } , ref){
    const id = useId()
    console.log(ref)
    return <div >
        <label className="form-label" htmlFor={id}>{label}</label>
        <input 
        ref={ref}
        type = 'text'
        id={id}
        className="form-control"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        
        />
    </div>
}
)
