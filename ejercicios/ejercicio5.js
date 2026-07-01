// Creamos un objeto llamado utils
// Dentro guardaremos varias funciones reutilizables
const utils = {
  // CAPITALIZE: Primera letra mayúscula, resto minúscula

  capitalize(str) {
    // charAt(0) obtiene el primer carácter
    // toUpperCase() lo convierte en mayúscula
    // slice(1) obtiene desde el segundo carácter
    // toLowerCase() convierte el resto en minúscula
    return (
      str.charAt(0).toUpperCase() +
      str.slice(1).toLowerCase()
    );
  },
  // TRUNCAR TEXTO Acorta si supera el límite
  truncar(str, max = 50) {
    if (str.length > max) {
      // corta desde posición 0 hasta el max y agrega ...
      return str.slice(0, max) + "...";
    }
    return str;
  },
  formatearPrecio(
    num,
    moneda = "CLP"
  ) {
    // toLocaleString("es-CL") agrega puntos de miles
    return `${moneda} ${num.toLocaleString("es-CL")}`;
  },
  agruparPor(
    array,
    propiedad
  ) {
    const resultado = {};
    // Recorrer cada objeto del array

    array.forEach(item => {
      const clave =
        item[propiedad];
      // Si el grupo aún no existe crear arreglo vacío
      if (!resultado[clave]) {
        resultado[clave] = [];
      }
      // Agregar objeto al grupo
      resultado[clave].push(item);
    });
    return resultado;
  }
};

console.log("CAPITALIZE");
console.log(utils.capitalize("hOLA MUNDO"));
console.log(utils.capitalize("jESSE"));
console.log("TRUNCAR");
console.log(utils.truncar("Texto corto"));
console.log(utils.truncar("Este texto es extremadamente largo para mostrar completo", 20));
console.log("PRECIO");
console.log(utils.formatearPrecio(8500));
console.log(utils.formatearPrecio(1250000));
console.log(utils.formatearPrecio(99999,"USD"));
// Creamos arreglo de objetos
const productos = [
  {
    nombre: "Polera",
    categoria: "ropa"
  },
  {
    nombre: "Mouse",
    categoria: "tecnología"
  },
  {
    nombre: "Pantalón",
    categoria: "ropa"
  },
  {
    nombre: "Teclado",
    categoria: "tecnología"
  }
];
console.log("AGRUPAR");
console.log(utils.agruparPor(productos,"categoria"));