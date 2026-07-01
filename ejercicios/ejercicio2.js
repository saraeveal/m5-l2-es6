function calcularPedido({
    bebida,
    tamano ="mediano", 
    extras = [],
    azucar = true
}) {
    const extrasTexto = extras.length > 0 ? extras.join(", ") : "ninguno";
    return `${bebida} | Tamaño: ${tamano} | Extras: ${extrasTexto} | Azúcar: ${azucar ? "Sí" : "No"}`;
}
const pedido1 = calcularPedido({
    bebida: "Espresso",
});
const pedido2 = calcularPedido({
    bebida: "Latte",
    tamano: "grande"
});
const pedido3 = calcularPedido({
    bebida: "Cappuccino",
    extras: ["canela", "leche extra"],
    azucar: false
});
const pedido4 = calcularPedido({
    bebida: "Mocha",
    tamano: "grande",
    extras: ["chocolate", "crema"],
    azucar: true
});
console.log(`Orden 1: ${pedido1}`);
console.log(`Orden 2: ${pedido2}`);
console.log(`Orden 3: ${pedido3}`);
console.log(`Orden 4: ${pedido4}`);