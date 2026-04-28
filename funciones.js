console.log("PRACTICANDO RETURN---------------- ");


const calculatotal=(cuota, matricula)=>{
    return cuota + matricula;
}

const mostrarrecibo = (nombre , montofinal)=>{
    return "el alumno " + nombre + " debe pagar el monto de " + montofinal;
}
let pagomateo= calculatotal (110,50);
 console.log(mostrarrecibo("mateo" , pagomateo));