const promesa = new Promise((resolve,reject)=>{
    setTimeout(() => {
        //resolve(7.0) //Resolve es cuando se acepta
        reject("No se saco más de un 4") //Reject es cuando se rechaza
    }, 4000);
})

console.log("Esperando respuesta...");

promesa.then((valor)=>{ //Then es cuando se cumple la condicion
    console.log(`Realmente se saco un ${valor}`);
}).catch((reason)=>{ //Catch es cuendo no se cumple la condicion
    console.log(reason);
    console.log("Puro humo");
}).finally(()=>{ //Finally ocurre si o si al final de la ejecucion
    console.log("Me da lo mismo...");
})