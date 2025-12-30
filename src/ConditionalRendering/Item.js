import React from "react";


export default function Item({name,importance})
{
    return(
         <li className="item">
            {importance>0  && ''}
            {importance>0 && 
            <i>(Impotance {importance})</i>}
         </li>
    )
}