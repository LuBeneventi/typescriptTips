const juegos=["LoL","Arma","Valorant","Pac-man","Mega-man"]

const [j1,j2,j3,j4]=juegos

console.log(j1,j2,j3,j4);

console.log(juegos);

const [,otroGame,,game]=juegos
console.log(otroGame,game);

const retornoArreglo=()=>{
    return["Baldur´s Gate",2021,"Larian"] as const
}

const [titulo,anio,estudio]=retornoArreglo();
console.log(titulo,anio,estudio);