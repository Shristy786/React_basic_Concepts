import React from "react";
import { useState } from "react";
import {sculptures} from './Data';


export default function SculptureList()
{

    const[index,setIndex]=useState(0);
    const[show,setShow]=useState(false);
    let sculpture =sculptures[index];

    let hasPrev=index>0;
    let hasNext=index<sculptures.length-1;

    function handlePrevClick()
    {
       if(hasPrev)
       {
        setIndex(index-1);
       }
    }
    function handleNextClick()
    {
        if(hasNext){
 setIndex(index+1);
        }
       
    }
    function handleMoreClick()
    {
        setShow(!show);
    }
    return(
<>
<button onClick={handlePrevClick} disabled={!hasPrev}>
    Prev
</button>
<button onClick={handleNextClick} disabled={!hasNext}>
    Next
</button>
<h2>
    <i>{sculpture.name}</i>
    by {sculpture.artist}
</h2>
<h3>
    ({index+1} of {sculptures.length})
</h3>
<button onClick={handleMoreClick}>
   {show?'Hide':'Show'}
</button>
{show && <p> {sculpture.description}</p>}
  <img 
        src={sculpture.url} 
        alt={sculpture.alt}
      />
</>
    )
}