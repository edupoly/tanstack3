import Recipes from '@/components/Recipes'
import { queryOptions } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';

export const recipesQueryOptions = queryOptions({
    queryKey:['recipes'],
    queryFn:async ()=>{
        var data = await fetch("https://dummyjson.com/recipes").then(res=>res.json())
        return data.recipes as Array<any>;
    }
})

export const Route = createFileRoute('/recipes/')({
  loader:({context:{queryClient}})=>{
    return queryClient.ensureQueryData(recipesQueryOptions)
  },
  component: Recipes
})
