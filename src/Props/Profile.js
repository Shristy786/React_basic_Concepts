import React from 'react';
import  Avatar from './Avatar'
import Card from './Card'


export default function Profile()
{
return (

    <div>
        <Card>
              <Avatar person=
        {{
        name:"Shristy" ,
         imageId:'YfeOqp2'
        }}
    size={100}/>
        </Card>
       

    <Avatar size={80}
    person={
        {
            name:"shristy",
            imageId:'OKS67lh'
        }
    }
    />
    </div>
   
)
}