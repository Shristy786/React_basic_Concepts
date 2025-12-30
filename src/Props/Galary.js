import React from 'react'
import UserInfo from './UserInfo.js';


export default function Gallery() {
  return (
    <div>
      <UserInfo
      imageId="szV5sdG"
      name="Maria Skłodowska-Curie"
    profession="physicist and chemist"
    discovery="polonium (chemical element)"
      awards={[
          'Nobel Prize in Physics',
          'Nobel Prize in Chemistry',
          'Davy Medal',
          'Matteucci Medal'
        ]}   
      />
      <UserInfo
      imageId=" YfeOqp2"
      name="Maria Katsuko Saruhashi"
    profession="geochemist"
    discovery="a method for measuring carbon dioxide in seawater"
      awards={[
          'Miyake Prize for geochemistry',
          'Tanaka Prize'
        ]}   
      />

    </div>
  );
}