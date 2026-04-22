let estadoFisico="excelente";

if( estadoFisico === "excelente")
    {console.log("el jugador esta fino");

    } else if(estadoFisico==="regular"){
        console.log("el jugador ingresa al medio tiempo");
    } else {
        console.log("el jugador no puede jugar");
    }

// --- FASE 2: OPERADORES LÓGICOS ---
console.log("----------------------------");
console.log("CONTROL DE ACCESO:");

let tienePermiso = true;
let estaSano = true;

// El && (Y) es estricto: AMBOS deben ser true
if (tienePermiso === true && estaSano === true) {
    console.log("Resultado: Puede ingresar al proyecto.");
} else {
    console.log("Resultado: Acceso denegado (Falta permiso o salud).");
}

// El || (O) es flexible: con UNO que sea true, basta
let esAdmin = false;

if (estaSano === true || esAdmin === true) {
    console.log("Acceso de Emergencia: PERMITIDO por ser Admin.");
} else{
    console.log("habil te crees");
}

//practicando
console.log("-----------------------------");
console.log("ESTAMOS PRACTICANDO");

let carnet =true;
let matriculado=false;
let profesor=false;
 
if (profesor=== true){
console.log("Bivenido profesor")
}
else if (carnet===true && matriculado===true){
console.log("Bienvenido Alumno")
}
else{
console.log("Dirijase a dirreccion");
}