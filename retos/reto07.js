//La clase Producto
// S10

//paso 1
class Producto {
    constructor (codigo,nombre,precio,stock){
        this.codigo = codigo;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    describir() {
    return `${this.codigo} | ${this.nombre} | $${this.precio} | ${this.stock} uds`;
}

estaDisponible() {
    return this.stock > 0;
}

vender(cantidad){
    if (cantidad > this.stock){
       throw new Error(`Stock insuficiente de ${this.nombre}: hay ${this.stock}`);
    }
    else {
            return this.stock -= cantidad;
        }
    }
}

//paso 2
const cuaderno = new Producto ("P-001", "Cuaderno argollado", 8500, 12);
const lapiz = new Producto ("P-002", "Lápiz HB", 1200, 40);
const colores = new Producto ("P-004", "Colores x12", 14500, 0);

//paso 3
console.log(cuaderno.describir());
console.log (colores.describir());
console.log(cuaderno.vender(2));
console.log(lapiz.stock);


colores.estaDisponible();
try {
    console.log(colores.vender(1));
} catch (error) {
   console.log (`Error: ${error.message}`);
}

//paso 4
const catalogo = [cuaderno, lapiz, colores];
const resultado = catalogo.filter(producto => producto.estaDisponible()).map(producto => producto.nombre);
console.log(resultado);

//COMENTARIO: La diferencia entre clase y instancia, en la vida real es que La clase es como un molde 
// para hacer galletas, y la instancia es cada galleta que se crea utilizando ese molde.