interface Invitado {
    nombre: String,
    edad: number
}

const Invitados: Invitado[] = [
    {nombre: "Juan", edad: 24},
    {nombre: "Carlos", edad: 34},
    {nombre: "Ana", edad: 17}
]

function saludarInvitados(lista : Invitado[]): void {

    lista.forEach((persona : Invitado) => {
        console.log(`Saludos ${persona.nombre}, Felices ${persona.edad}`)
    })
}

saludarInvitados(Invitados)