// Definimos la función (La "jugada ensayada")
const calcularDescuento = (precioBase, esSocio) => {
    if (esSocio === true) {
        return precioBase * 0.8; // 20% de descuento
    } else {
        return precioBase; // Precio normal
    }
};

// Probamos la función
console.log("Precio para socio:");
console.log(calcularDescuento(100, true)); 

console.log("Precio para no socio:");
console.log(calcularDescuento(100, false));


console.log("-----------------------");


// Definimos la función con 3 parámetros
const generarRecibo = (cliente, monto, esVip) => {
    
    // Si es VIP, le hacemos un descuento del 10%
    if (esVip === true) {
        let totalConDescuento = monto * 0.9;
        return "FactuSimple: Hola " + cliente + ", su total con descuento VIP es: S/ " + totalConDescuento;
    } else {
        return "FactuSimple: Hola " + cliente + ", su total a pagar es: S/ " + monto;
    }
};

// --- EL LLAMADO (Aquí es donde le pasas los datos) ---

console.log(generarRecibo("Jhony", 200, true));
console.log(generarRecibo("Carlos", 150, false));


console.log("-----------------------");

const nombre = "Jhony"; // Variable global: se conoce en todo el archivo

const miFuncion = () => {
    if (true) {
        let mensaje = "Hola"; // Variable local: solo vive dentro del IF
        console.log(mensaje + " " + nombre); // Funciona  
    } 
};
miFuncion();