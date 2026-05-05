interface Producto {
    id: String,
    nombre: String,
    precio: number,
    stock: number
}

interface RespuestaCompra {
    confirmacion: boolean,
    montoTotal: number,
    mensaje: String
}

const productoBase: Producto = {
    id: "prod_01",
    nombre: "Teclado mecanico",
    precio: 75,
    stock: 2
}

function procesarCompra( producto: Producto, cantidad: number): String | RespuestaCompra {
    
    if  (cantidad > producto.stock){
        return "No hay suficiente stock"
    }
    
    const total: number = producto.precio * cantidad

    return {
        confirmacion: true,
        montoTotal: total,
        mensaje: `Compraste ${cantidad} unidades de ${producto.nombre} por un valor de ${total}`
    }
}

const resultado = procesarCompra(productoBase, 2)
console.log(resultado)
