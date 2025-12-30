import React, { useContext } from 'react';
import ThemeContext from '../Context/ThemeContext';

export default function ContentComponent(){

    const{theme,toggleTheme}=useContext(ThemeContext)
    return(
        <div>
            <h1>Theme is {theme}</h1>
            <button onClick={toggleTheme}>Toggle Theme</button>
        </div>
    )
}