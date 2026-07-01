// Set permite almacenar valores únicos, es decir, no se repiten
const presentes = new Set();

presentes.add("Ana");
presentes.add("Luis");
presentes.add("Pedro");
presentes.add("Camila");
presentes.add("Sofía");
presentes.add("Diego");
presentes.add("Ana");
presentes.add("Pedro");
presentes.add("Luis");
presentes.add("María");

console.log("Presentes:");
console.log(presentes);

console.log("Cantidad únicos:");
console.log(presentes.size);

// Map permite almacenar pares clave-valor, donde cada clave es única
const tardanzas = new Map();

function marcarTarde(nombre) {
  if (tardanzas.has(nombre)) {

    const actual =
      tardanzas.get(nombre);

    tardanzas.set(
      nombre,
      actual + 1
    );
  } else {
    tardanzas.set(nombre, 1);
  }
}

function getTardes(nombre) {
  return tardanzas.get(nombre) || 0;
}

function alumnosMasTardes() {

  let nombre = "";
  let mayor = 0;

  for (const [alumno, cantidad] of tardanzas.entries()) {

    if (cantidad > mayor) {
      mayor = cantidad;
      nombre = alumno;
    }
  }

  return nombre;
}

marcarTarde("Ana");
marcarTarde("Luis");
marcarTarde("Luis");
marcarTarde("Pedro");
marcarTarde("Luis");
marcarTarde("Camila");

console.log(tardanzas);
console.log(getTardes("Luis"));
console.log(alumnosMasTardes());