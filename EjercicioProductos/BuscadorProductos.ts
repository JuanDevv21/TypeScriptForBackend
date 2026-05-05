interface Prod {
    id: string,
    nombre: string,
    descripcion?: string
}

const inventario: Prod[] = [
    {id: "1", nombre: "Jabon", descripcion: "Producto para el cuidado de la piel"},
    {id: "2", nombre: "Shampoo", descripcion: "Producto para el cuidado del pelo"},
    {id: "3", nombre: "Crema dental"}
]

function buscarProducto(idBuscado : string): Prod | string  {
    const resultado = inventario.find(p => p.id === idBuscado)

    if (resultado){
        return resultado
    } else {
        return "Producto no encontrado"
    }
}

console.log(buscarProducto("11"))
console.log(buscarProducto("99"))