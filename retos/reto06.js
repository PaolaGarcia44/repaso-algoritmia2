//El producto como objeto
// S9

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

inventario.filter(producto => producto.stock<5).forEach(producto => console.log(`Reabastecer: ${producto.nombre}  (${producto.stock})`));
inventario.filter(producto => producto.categoria === "arte").map(producto => console.log( `[${producto.nombre}]`));
const productoEncontrado = inventario.find(producto => producto.codigo === "P-004");console.log(productoEncontrado.nombre);
const condicionStock=inventario.some(producto => producto.stock === 0); console.log(`${condicionStock}`);
const reduceTotal =inventario.reduce((acumulador, producto) => acumulador + producto.stock, 0); console.log(`total de unidades: ${reduceTotal}`);
const valorInventario = inventario.reduce((acumulador, producto)=> acumulador + (producto.precio * producto.stock), 0); console.log(`valor total del inventario: $${valorInventario}`);
const copia =inventario.slice().sort((a,b)=> a.precio - b.precio).map(producto => producto.nombre).join("<"); console.log (`${copia}`);
console.log (`${inventario[0].nombre}`);

// COMENTARIO: En este es más facil de escribirlo pero de leerlo y entenderlo a la primera me gusta más en el reto 05.