/* Ficha y cuenta del producto */
// S4
/* paso 1  */
const nombre = "Cuaderno argollado";
const precio = 8500;
let stock = 12 ;
const disponible = true;

/* paso 2 */
console.log (`Producto: ${nombre}`);
console.log (`Precio: ${precio}`);
console.log (`Stock: ${stock} unidades`);

/* paso 3 */
console.log (`typeof nombre:${ typeof nombre}` )
console.log (`typeof precio:${ typeof precio}` )
console.log (`typeof disponible:${ typeof disponible}` )

/* paso 4 */
const cantidad = 3 ;
let subtotal = precio * cantidad;
let iva = Math.round (subtotal * 0.19);
let total = subtotal + iva ;

console.log (`Subtotal: ${ subtotal}`)
console.log (`IVA: ${iva}`)
console.log (`Total: ${ total}`)

/* /* paso 5  */
 stock -= cantidad;
console.log(`Stock despues de la venta: ${stock}`)
 
/* paso 6  */
let stock_des_venta = Math.floor (stock/5);
console.log(`Cajas completas:  ${stock_des_venta }`)

let caja =  (stock % 5);
console.log(`Cuadernos sueltos:${caja}`)

/* paso 7  */
let envioGratis = true;
const esClienteFrecuente = true;
envioGratis = (total >= 50000 || esClienteFrecuente);
 console.log(`¿Envío gratis?:${envioGratis}`)

/* paso 8  */
/*  que pasa con "5"+ 3= como ambas variables son distintas solo se concatenan o juntan  */

console.log (`"5" + 3 -> ${"5" + 3}`);
/*  que pasa con "5"*3= considera la multiplicaciòn y el string lo convierte en numero */
console.log (`"5" * 3 -> ${"5" * 3}`)
/*  que pasa con "5"*3= hace que compare valor y tipo de dato y como son dos variables diferentes lo coloca false */
console.log (`"8500" === 8500 -> ${"8500" === 8500}`)


