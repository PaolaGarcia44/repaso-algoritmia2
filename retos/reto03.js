//La caja registradora
// //S6

//PASO 1
//1
function calcularSubtotal(precio, cantidad) {
    return precio * cantidad;
}
//2
function obtenerPorcentajeDescuento(cantidad) {
    return cantidad >= 10 ? 0.15*100 : cantidad >= 5 && cantidad < 10 ? 0.10*100 : 0;
}
//3
function calcularTotal(precio, cantidad) {

    let subtotal = calcularSubtotal(precio, cantidad);
    let porcentaje = obtenerPorcentajeDescuento(cantidad);
    let descuento = Math.round(subtotal * porcentaje / 100);
    let base = subtotal - descuento;
    return base + Math.round(base * 0.19);

}
//4
const formatearPesos = (valor) => `$${valor}`

//PASO 2

function validarCantidad(cantidad){
    if ( typeof cantidad !== 'number' ){
        throw new Error('La cantidad debe ser un número');
    } else if (cantidad <= 0){
        throw new Error('La cantidad debe ser mayor que 0');
    }
}

function venderSeguro(precio, cantidad){
    try {
        validarCantidad(cantidad);
        console.log (`Venta OK: ${formatearPesos(calcularTotal(precio, cantidad))}`);
    }
    catch (error) {
        console.log (`Venta rechazada: ${error.message}`);
    }
}



venderSeguro(8500, 3);
venderSeguro(2000, 6);
venderSeguro(8500, "3");
venderSeguro(8500, 0);
