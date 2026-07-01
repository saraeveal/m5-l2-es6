const rock = [
  "Bohemian Rhapsody - Queen",
  "Smells Like Teen Spirit - Nirvana",
  "Hotel California - Eagles"
];

const pop = [
  "Bad Romance - Lady Gaga",
  "Blinding Lights - The Weeknd",
  "Shake It Off - Taylor Swift"
];

const electro = [
  "Titanium - David Guetta",
  "Animals - Martin Garrix",
  "Wake Me Up - Avicii"
];

// Spread para combinar todas las canciones en un solo array
// no modificar los arrays originales
const todasLasCanciones = [
  ...rock,
  ...pop,
  ...electro
];

// Mostramos el nuevo arreglo combinado
console.log(todasLasCanciones);

// Revisamos que los arreglos oringinales no se hayan modificado
console.log("Rock:", rock.length);
console.log("Pop:", pop.length);
console.log("Electro:", electro.length);

// Función para crear una playlist con nombre y canciones
const crearPlaylist = (nombre, ...canciones) => {
  return {
    nombre,
    canciones,
    total: canciones.length
  };
};

// Creamos una playlist usando spread para pasar las canciones de rock y pop
const playlist = crearPlaylist(
  "Favoritas",
  ...rock,
  ...pop
);

const playlistExpandida = {
  ...playlist,

  canciones: [
    ...playlist.canciones,
    "Starlight - Muse",
    "Levels - Avicii"
  ],

  total: playlist.canciones.length + 2
};

console.log("Playlist creada:");
console.log(playlist);

console.log("Playlist expandida:");
console.log(playlistExpandida);