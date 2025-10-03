const Persona={
    Nombre: "Wacoldo",
    Edad: 40,
    id:"waco"
}

console.log(Persona);
//Desestructurar los atributos en variables independientes
const {id,Nombre,Edad} = Persona;
console.log(id,Nombre,Edad);

//Crear una interfaz para utilizar los datos
interface Alumno{
    id:String,
    Nombre:String,
    Edad:number,
    carrera?: String | undefined
}

const useContext=({id,Nombre,Edad,carrera="Suspendido"}:Alumno)=>{
    return{
        key:id, 
        usuario:{
            Nombre:Nombre,
            Edad
        },
        carrera
    }
}

const contexto=useContext(Persona)

console.log(contexto);

const {key,carrera,usuario:{Nombre:DatosPersona}}=contexto

console.log(key,carrera,DatosPersona);