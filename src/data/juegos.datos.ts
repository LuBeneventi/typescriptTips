export interface Juego{
    titulo:String,
    anio:number,
    categoria:String
}

export enum Categoria{
    Rol='Rol',
    FPS='FPS',
    Accion='Accion',
    Novel_Visual='Novel Visual',
    Simulador='Simulador'
}

export const juegos:Juego[]=[
    {
    titulo:'Roblox',
    anio:2015,
    categoria:Categoria.Simulador
    },{
        titulo:'Baldur´s Gate',
        anio:2020,
        categoria:Categoria.Rol
    },{
        titulo:'Battlefield',
        anio:2025,
        categoria:Categoria.Accion
    }

]

console.log(juegos);

