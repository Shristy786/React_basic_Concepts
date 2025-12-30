import React from 'react'
import { recipes } from './recipes.js';
import Ingredient from './Ingredient.js';

export default function RecipeList() {
  return (
    <div>
      <h1>Recipes</h1>
      {
        recipes.map(recipe=>
          <Ingredient {...recipe} key={recipe.id}/>
        )
      }
          </div>
 
  );
}