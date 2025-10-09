import type { Meal, Meals } from '../interfaces/meals';

async function obtenerMealxId():Promise<Meal|undefined>{
   const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`)
   const data:Meals = await response.json()
   const comida:Meal = data.meals[0]
   //console.log(data.meals[0].strMealThumb);
   return comida
}


async function obtenerImagenxId():Promise<string|undefined> {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772`)
    const data:Meals = await response.json()
    return data.meals[0].strMealThumb
}


const imgComponent =(url:string)=>{
    const etiquetaImagen = document.createElement("img")
    etiquetaImagen.src = url;
    etiquetaImagen.width = 250;
    document.body.appendChild(etiquetaImagen)
}

obtenerImagenxId().then((datos)=>{
    if(datos !== undefined) imgComponent(datos)
}).catch((reason)=>{
    console.error(reason);
})