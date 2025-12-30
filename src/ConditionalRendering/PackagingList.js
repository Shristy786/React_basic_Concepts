import React from 'react';
import Item from './Item'


export default function PackagingList()
{
    return(
        <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
         <Item importance={9} 
      name="Space Suit"/>
        <Item 
          importance={0}
          name="Helmet with a golden leaf" 
        />
        <Item 
         importance={6}
          name="Photo of Tam" 
        />
      </ul>
     
      </section>
    )
}