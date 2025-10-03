import { juegos, type Juego,  } from "../data/juegos.datos"


const juegoxTitulo=(t:String):Juego | undefined=>{
    const g=juegos.find(j=>{
        return j.titulo == t
    })

    return g;
}

console.log(juegoxTitulo('Baldur´s Gate'));