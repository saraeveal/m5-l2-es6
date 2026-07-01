
// Recibe un ID, espera 1 segundo, si el ID es válido con resolve devuelve usuario
// Si no reject sale error
function verificarUsuario(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Validación
      if (id < 0) {
        reject(
          "Error: ID inválido"
        );
      } else {
        resolve({
          id,
          nombre: "Jesse",
          email: "jesse@email.com"
        });
      }
    }, 1000);
  });
}

// Recibe usuario, espera 1 segundo y agrega permisos
function obtenerPermisos(usuario) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!usuario) {
        reject(
          "Error: usuario inexistente"
        );
      } else {
        resolve({
          // copiamos usuario
          ...usuario,
          // agregamos permisos
          permisos: [
            "leer",
            "escribir"
          ]
        });
      }
    }, 1000);
  });
}


// Recibe datos finales y devuelve mensaje

function cargarDashboard(datos) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `Dashboard listo para ${datos.nombre}`
      );
    }, 1000);
  });
}
console.log("Iniciando login...");

verificarUsuario(5).then(usuario => {
    console.log("Usuario verificado:");
    console.log(usuario);
    // pasa al siguiente paso
    return obtenerPermisos(
      usuario
    );
  })

  .then(datos => {
    console.log("Permisos cargados:");
    console.log(datos);
    return cargarDashboard(datos);
  })

  .then(resultado => {
    console.log(resultado);
  })

  .catch(error => {
    console.log("Ocurrió un error:");
    console.log(error);
  });
console.log("Probando error...");

verificarUsuario(-1)
  .then(usuario =>
    obtenerPermisos(usuario)
  )
  .then(datos =>
    cargarDashboard(datos)
  )
  .then(resultado =>
    console.log(resultado)
  )
  .catch(error => {
    console.log("Error capturado:");
    console.log(error);
  });