//Descuentos y la semana del inventario
//S5
//Parte A · Descuento
 //paso 1
const cantidad =12;

//paso 2 
let porcentaje = 0;
if(cantidad >=10 ){
    porcentaje = 0.15;
    } else if(cantidad >=5 && cantidad <10){
        porcentaje = 0.10;
    }
    else {
        porcentaje = 0;
    }
/* console.log(`Descuento: ${porcentaje*100}%`); */

//paso 3 

const tipo = cantidad >=10 ? "mayorista" : "al detal";

//paso 4
console.log(`Cantidad: ${cantidad} | Descuento :${porcentaje*100}% | compra ${tipo}`);

//Parte B · La semana del inventario

//paso 1 
let stock = 50;
const ventaDiaria = 8;
let totalVendido = 0;

//paso 2
for (let dia = 1; dia <= 7; dia++) {
    if (stock <= ventaDiaria) {
        console.log(`Día ${dia}: stock insuficiente (${stock}). ¡Hay que reabastecer!`);
        break
     }
     else {
        stock -= ventaDiaria;
        totalVendido += ventaDiaria;
        console.log (`Día ${dia}: se vendieron ${ventaDiaria},quedan ${stock}`);
     }  
}

console.log (`Total vendido: ${totalVendido}`);