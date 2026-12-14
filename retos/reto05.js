// El inventario con ciclos
//S8

//paso 1
const inventario = [
  { codigo: "P-001", nombre: "Cuaderno argollado", categoria: "cuadernos", precio: 8500, stock: 12 },
  { codigo: "P-002", nombre: "Lápiz HB", categoria: "escritura", precio: 1200, stock: 40 },
  { codigo: "P-003", nombre: "Borrador de nata", categoria: "escritura", precio: 800, stock: 3 },
  { codigo: "P-004", nombre: "Colores x12", categoria: "arte", precio: 14500, stock: 0 },
  { codigo: "P-005", nombre: "Regla 30 cm", categoria: "geometria", precio: 2500, stock: 7 },
  { codigo: "P-006", nombre: "Block iris", categoria: "arte", precio: 6000, stock: 4 }
];

//paso 2 
for (let i =0 ; i < inventario.length; i++) {
    const producto = inventario[i];
    console.log (`${i}.  ${inventario[i].codigo}| ${inventario[i].nombre} | $${inventario[i].precio}| ${inventario[i].stock} uds`);
}

// paso 3 
let suma = 0;
for (const productos of inventario) {
    suma += productos.stock;
    
}

console.log (`total de unidades : ${suma} `);

//paso 4
let masCaro = inventario[0];
for (const producto of inventario) {
if (producto.precio > masCaro.precio) {
    masCaro = producto;
}
}
console.log (`más caro: ${masCaro.nombre} ($${masCaro.precio})`);

//paso 5
function buscarPorCodigo(inventario, codigo){ 
for (const producto of inventario) {
    if (producto.codigo === codigo){
        return producto;
    }
}
return null;
}

//paso 6

function obtenerAgotados(inventario){
    const agotados = [];
    for (const producto of inventario) {
        if (producto.stock ===0){
            agotados.push(producto.nombre);
        }
    }
    return agotados;
}

console.log(buscarPorCodigo(inventario, "P-005").nombre);
console.log(buscarPorCodigo(inventario, "P-999"));
console.log(obtenerAgotados(inventario));