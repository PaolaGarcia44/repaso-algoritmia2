//El producto como objeto
// //S7


const producto = {
  codigo: "P-001",
  nombre: "Cuaderno argollado",
  precio: 8500,
  stock: 12,
  categoria: "cuadernos",
  proveedor: {
    nombre: "Distribuidora Norte",
    telefono: "604 444 1234"
  },
// paso 1
  describir() {
    return `${this.nombre}(${this.codigo}) - $${this.precio} - ${this.stock} uds`;
  }
};


//paso 2
const campo ="categoria";
console.log (producto.nombre);
console.log(producto [campo]);
console.log(producto.proveedor.nombre);

//paso 3
producto.precio=9000;
producto.color ="azul";

//paso 4
console.log (producto.describir());
console.log ("stock" in producto );
console.log (producto.descuento);

//paso 5
for (const clave in producto) {
    if (!Object.hasOwn(producto, clave)) continue;
    
    const element = producto[clave];
    if (typeof element === "object" || typeof element === "function") {
    continue;
}
    console.log(`${clave}: ${element}`);
}

//paso 6
const alias = producto;
alias.stock = 5;
console.log(producto.stock); // predicción:imprime 5 por que si esta en stock pero son datos diferentes toma el ultimo.

const copia = { ...producto };
copia.stock = 100;
console.log(producto.stock); // predicción: imprime los valores anteriores pero además anexa el 100 

//COMENTARIO DE:¿por qué cambiar alias.stock sí cambió producto, pero cambiar copia.stock no? 
// Porque, el alias.stock solo crea como un tipo de referencia al mismo objeto de producto en el mismo espacio de memoria y cambia, mientras
// en copia.stock crea un nuevo objeto con las propiedades del producto ya declarado pero el valor del producto.stock no cambia todo lo contrario permanece igual. 
