enum EstadoPedido {
    Pendiente = "PENDIENTE",
    Enviado = "ENVIADO",
    Entregado = "ENTREGADO"
}

interface Pedido {
    id: String,
    monto: number,
    estado: EstadoPedido
}

const pedidosBase: Pedido[] = [
    {id: "1", monto: 25, estado: EstadoPedido.Pendiente},
    {id: "2", monto: 30, estado: EstadoPedido.Entregado},
    {id: "3", monto: 65, estado: EstadoPedido.Enviado},
    {id: "4", monto: 5, estado: EstadoPedido.Enviado}
]

function calcularTotalCamino(lista : Pedido[]): number {
    let total: number = 0

    lista.forEach((pedido : Pedido) => {
        if(pedido.estado === EstadoPedido.Enviado){
            total += pedido.monto
        }
    })

    return total
}

console.log("Total en camino: ", calcularTotalCamino(pedidosBase))