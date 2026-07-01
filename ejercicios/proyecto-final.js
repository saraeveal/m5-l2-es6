
class Tarea {
  // contador privado compartido
  static #contador = 0;
  constructor({
    titulo,
    descripcion = "",
    prioridad = "media",
    etiquetas = []
  }) {
    // aumentar contador
    Tarea.#contador++;

    // asignar ID automático
    this.id = Tarea.#contador;
    this.titulo = titulo;
    this.descripcion = descripcion;
    this.prioridad = prioridad;

    // por defecto comienza pendiente
    this.completada = false;
    this.etiquetas = etiquetas;
  }
}
class GestorTareas {
  // campos privados
  #tareas = [];
  #completadas = new Set();
  #estadisticas = new Map();
  agregar({
    titulo,
    descripcion,
    prioridad = "media",
    etiquetas = []
  }) {
    const tarea = new Tarea({
      titulo,
      descripcion,
      prioridad,
      etiquetas
    });
    this.#tareas.push(
      tarea
    );
    // actualizar estadísticas
    const actual =
      this.#estadisticas.get(
        prioridad
      ) || 0;

    this.#estadisticas.set(
      prioridad,
      actual + 1
    );
    return tarea;
  }
  completar(id) {
    const tarea =
      this.#tareas.find(
        t => t.id === id
      );
    if (tarea) {
      tarea.completada = true;
      this.#completadas.add(
        id
      );
    }
  }
  filtrarPor(
    prioridad
  ) {
    return this.#tareas.filter(
      t =>t.prioridad === prioridad);
    }
  buscar(
    termino
  ) {
    return this.#tareas.filter(
      tarea =>
        tarea.titulo
          .toLowerCase()
          .includes(
            termino.toLowerCase()
          )
        ||
        tarea.descripcion
          .toLowerCase()
          .includes(
            termino.toLowerCase()
          )
    );
  }
  obtenerEtiquetas() {
    const etiquetas =
      new Set();
    this.#tareas.forEach(
      tarea => {
        tarea.etiquetas
          .forEach(
            etiqueta => {
              etiquetas.add(
                etiqueta
              );
            }
          );
      }
    );
    return etiquetas;
  }
  get resumen() {
    const resultado ={};
    this.#estadisticas.forEach(
      (
        cantidad,
        prioridad
      ) => {
        resultado[
          prioridad
        ] = cantidad;
      }
    );
    return resultado;
  }
  async exportar() {
    return new Promise(
      resolve => {
        setTimeout(() => {
          resolve(
            JSON.stringify(
              this.#tareas,
              null,
              2
            )
          );
        }, 500);
      }
    );
  }

  static async importar(
    json
  ) {
    const datos =
      JSON.parse(json);
    const gestor =
      new GestorTareas();
    datos.forEach(
      tarea => {
        gestor.agregar({
          titulo:
            tarea.titulo,
          descripcion:
            tarea.descripcion,
          prioridad:
            tarea.prioridad,
          etiquetas:
            tarea.etiquetas
        });
      }
    );
    return gestor;
  }
}

(async () => {
    const gestor =
    new GestorTareas();
    // 8 tareas
    gestor.agregar({
    titulo:"Estudiar ES6",
    descripcion:"Practicar clases",
    prioridad:"alta",
    etiquetas:["estudio"]
    });

    gestor.agregar({
    titulo:"Comprar pan",
    prioridad:"baja",
    etiquetas:["hogar"]
    });

    gestor.agregar({
    titulo:"Proyecto JS",
    descripcion:"Entregar módulo",
    prioridad:"alta",
    etiquetas:["codigo"]
    });

    gestor.agregar({
    titulo:"Leer",
    prioridad:"media",
    etiquetas:["libro"]
    });

    gestor.agregar({
    titulo:"Limpiar",
    prioridad:"baja",
    etiquetas:["hogar"]
    });

    gestor.agregar({
    titulo:"Estudiar SQL",
    prioridad:"alta",
    etiquetas:["estudio"]
    });

    gestor.agregar({
    titulo:"Preparar prueba",
    prioridad:"media",
    etiquetas:["estudio"]
    });

    gestor.agregar({
    titulo:"Ordenar escritorio",
    prioridad:"baja",
    etiquetas:["hogar"]
    });

    // completar 3
    gestor.completar(1);
    gestor.completar(3);
    gestor.completar(6);

    // filtrar
    console.log("PRIORIDAD ALTA");
    console.log(gestor.filtrarPor("alta"));

    // buscar
    console.log("BUSCAR estudiar");
    console.log(gestor.buscar("estudiar"));

    // etiquetas
    console.log("ETIQUETAS");
    console.log(gestor.obtenerEtiquetas());

    // exportar
    const json = await gestor.exportar();
    console.log("JSON EXPORTADO");
    console.log(json);

    // importar
    const nuevo = await GestorTareas.importar(json);
    console.log("IMPORTADO");
    console.log(nuevo);

    // resumen
    console.log("RESUMEN");
    console.log(gestor.resumen);
})();