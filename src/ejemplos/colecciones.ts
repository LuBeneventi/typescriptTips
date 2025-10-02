let arreglo:number[]=[10,24,38,41,56,69]

console.log(arreglo);

console.log(arreglo[3]);
console.log(arreglo.length);
arreglo.push(75)
console.log(arreglo);
for (let index = 0; index<arreglo.length; index++){
    console.log(arreglo[index]);
}

arreglo.forEach(element => {
    console.log(element);
});

//console.log("Version PRO");
//arreglo.forEach(console.log)

const otroArreglo = [100,200,300,400]
//arreglo = arreglo.concat(otroArreglo)
console.log(arreglo);

console.log("OTRO METODO");
arreglo.push(...otroArreglo)
console.log(arreglo);

const arreglo3:number[] = [5,6,7,8,9]

arreglo.unshift(...arreglo3)
console.log(arreglo);
