console.log("PRACTICANDO RETURN---------------- ");


const calculatotal=(cuota, matricula)=>{
    return cuota + matricula;
}

const mostrarrecibo = (nombre , montofinal)=>{
    return "el alumno " + nombre + " debe pagar el monto de " + montofinal;
}

let pagomateo= calculatotal (110,50);
let mensaje= mostrarrecibo("mateo" , pagomateo); 
console.log(mensaje);



console.log ("----------------------");


const evaluarGoles= (cantidad)=>{
    if(cantidad <3){
        return"necesita entrenamiento";
    }else{
        return"esta encendido";
    }
}
const reporteFinal=(nombre,goles)=>{
    let resultado =evaluarGoles (goles);
    return "jugador " + nombre + "-diaagnostico :" + resultado ;
}
console.log(reporteFinal("jhony",4));
