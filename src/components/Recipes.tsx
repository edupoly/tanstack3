import { recipesQueryOptions } from "@/routes/recipes"
import { useSuspenseQuery } from "@tanstack/react-query"

function Recipes() {
   const { data: recipes } = useSuspenseQuery(recipesQueryOptions)
    
  return (
    <div>
        <h1>Recipes</h1>
        <ul>
          {
            recipes.map((recipe)=>{
              return <li>{recipe.name}</li>
            })
          }
        </ul>
    </div>
  )
}

export default Recipes