const persona={
    nombre:"Wacoldo",
    Apellido:"Soto",
    Edad:40,
    Telefonos:{
        tel1:"954536969",
        tel2:"958212563"
    }
}

console.log({persona});
//console.log(persona.nombre);
//console.log(persona.Telefonos.tel2);

//const p2=persona //Referencia la misma posicion de memoria
const p2 = structuredClone(persona)
//console.log("PERSONA COPIA");
//console.log(p2);
p2.nombre ="Diogenes"
p2.Telefonos.tel1 ="974145869"
console.log(persona,p2);
