import { getImageUrl } from './utils.js';
import React from 'react'


export default function Avatar(person,size){
    return(
        <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
    )
}