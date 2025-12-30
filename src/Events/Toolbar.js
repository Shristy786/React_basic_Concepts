import React from 'react';
import Button from './Button';



export default function Toolbar()
{
    return  (
       <div className='Toolbar' onClick={()=>{
        alert("you have clicked the toolbar")
       }}>
         <Button onClick={()=>alert("Playing!")}>
            Play Movie
         </Button>
         <Button onClick={()=>alert("Playing!")}>
        Upload Image
         </Button >
       </div>
    );
}