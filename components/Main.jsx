import { useState } from 'react'

import ClaudeRecipie from './ClaudeRecipie'
import IngredientsList from './IngredientsList'

export default function Main() {

   

    const [ingredients, setIngredients] = useState(["chicken", "all the main spices", "curd", "flour"])

    const [recipie, setRecipie] = useState("")

    

    


    function getIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])

    }

    const listIngredientItems = ingredients.map((x) => {
        return (
            <li key={x}>{x}</li>
        )
    })



    async function getRecipe() {
        const ingredientsArray = ingredients.map(item => item.trim());
        try {
            const response = await fetch('http://localhost:3000/get-recipe', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ ingredients: ingredientsArray }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            console.log(data)
             // Store the received recipe
            setRecipie(data.recipe);
        } catch (error) {
            console.error('Error fetching recipe:', error);
            // You can set an error state here to show a message to the user
        }
    }



    return (
        <main>
            <form className='ingredient-form'
                action={getIngredient}
            >
                <input
                    type='text'
                    placeholder='e.g. oregano,curd...'
                    aria-label='Add-ingredients'
                    name='ingredient'
                    required
                />
                <button  >
                    <span className='button-text'> + Add ingredients </span>
                </button>
            </form>

            {ingredients.length > 0 && 
                <IngredientsList 
                   ingredients={ingredients} 
                   listIngredientItems={listIngredientItems}
                   recipie={getRecipe}
                /> }
            {recipie && <ClaudeRecipie  data = {recipie}/>}
        </main>
    )
}