import React from "react";

export default function Button({onClick,children})
{

   
    return(
       <button onClick={e=>{
        e.stopPropagation();
        onClick();
       }}>
            {children}
       </button>
    )
}