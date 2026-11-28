export const RECOMPENSA_DIARIA = 10
export const RECOMPENSA_ANUNCIO = 15
export const MAXIMO_ANUNCIOS_DIARIOS = 3

const crearColor = (articulo) => ({
  ...articulo,
  categoria: 'color',
  coleccion: 'colores',
  representacion: null,
})

const crearTablero = (articulo) => ({
  ...articulo,
  categoria: 'tablero',
  coleccion:
    articulo.id === 'tableroFuegoHielo'
      ? 'elementos'
      : [
            'tableroTrianguloMistico',
            'tableroLaberintoCuadrado',
            'tableroEstrellaCelestial',
            'tableroNucleoHexagonal',
            'tableroFestivalGeometrico',
          ].includes(articulo.id)
        ? 'figuras'
        : 'clasica',
})

export const catalogoArticulos = Object.freeze([
  crearColor({
    id: 'rojo',
    claveNombre: 'tienda.colores.rojo',
    precio: 0,
    variable: '--color-catalogo-rojo',
    colorVista: '#ff4757',
    inicial: true,
  }),
  crearColor({
    id: 'azul',
    claveNombre: 'tienda.colores.azul',
    precio: 0,
    variable: '--color-catalogo-azul',
    colorVista: '#1e90ff',
    inicial: true,
  }),
  crearColor({
    id: 'amarillo',
    claveNombre: 'tienda.colores.amarillo',
    precio: 60,
    variable: '--color-catalogo-amarillo',
    colorVista: '#ffdf3e',
  }),
  crearColor({
    id: 'verde',
    claveNombre: 'tienda.colores.verde',
    precio: 60,
    variable: '--color-catalogo-verde',
    colorVista: '#00e676',
  }),
  crearColor({
    id: 'naranja',
    claveNombre: 'tienda.colores.naranja',
    precio: 60,
    variable: '--color-catalogo-naranja',
    colorVista: '#ff8c00',
  }),
  crearColor({
    id: 'magenta',
    claveNombre: 'tienda.colores.magenta',
    precio: 60,
    variable: '--color-catalogo-magenta',
    colorVista: '#ff4fd8',
  }),
  crearColor({
    id: 'turquesa',
    claveNombre: 'tienda.colores.turquesa',
    precio: 60,
    variable: '--color-catalogo-turquesa',
    colorVista: '#27e6d6',
  }),
  crearColor({
    id: 'blanco',
    claveNombre: 'tienda.colores.blanco',
    precio: 60,
    variable: '--color-catalogo-blanco',
    colorVista: '#ffffff',
  }),
  crearColor({
    id: 'negro',
    claveNombre: 'tienda.colores.negro',
    precio: 60,
    variable: '--color-catalogo-negro',
    colorVista: '#000000',
  }),
  crearColor({
    id: 'rojoFluor',
    claveNombre: 'tienda.colores.rojoFluor',
    precio: 120,
    variable: '--color-catalogo-rojo-fluor',
    colorVista: '#ff4757',
  }),
  crearColor({
    id: 'azulFluor',
    claveNombre: 'tienda.colores.azulFluor',
    precio: 120,
    variable: '--color-catalogo-azul-fluor',
    colorVista: '#1e90ff',
  }),
  crearColor({
    id: 'amarilloFluor',
    claveNombre: 'tienda.colores.amarilloFluor',
    precio: 120,
    variable: '--color-catalogo-amarillo-fluor',
    colorVista: '#ffdf3e',
  }),
  crearColor({
    id: 'verdeFluor',
    claveNombre: 'tienda.colores.verdeFluor',
    precio: 120,
    variable: '--color-catalogo-verde-fluor',
    colorVista: '#00e676',
  }),
  crearColor({
    id: 'naranjaFluor',
    claveNombre: 'tienda.colores.naranjaFluor',
    precio: 120,
    variable: '--color-catalogo-naranja-fluor',
    colorVista: '#ff8c00',
  }),
  crearColor({
    id: 'magentaFluor',
    claveNombre: 'tienda.colores.magentaFluor',
    precio: 120,
    variable: '--color-catalogo-magenta-fluor',
    colorVista: '#ff4fd8',
  }),
  crearColor({
    id: 'turquesaFluor',
    claveNombre: 'tienda.colores.turquesaFluor',
    precio: 120,
    variable: '--color-catalogo-turquesa-fluor',
    colorVista: '#27e6d6',
  }),
  crearColor({
    id: 'blancoFluor',
    claveNombre: 'tienda.colores.blancoFluor',
    precio: 120,
    variable: '--color-catalogo-blanco-fluor',
    colorVista: '#e6fbff',
  }),
  crearColor({
    id: 'negroFluor',
    claveNombre: 'tienda.colores.negroFluor',
    precio: 120,
    variable: '--color-catalogo-negro-fluor',
    colorVista: '#000000',
  }),
  {
    id: 'simboloX',
    categoria: 'simbolo',
    coleccion: 'clasica',
    claveNombre: 'tienda.simbolos.x',
    precio: 0,
    inicial: true,
    representacion: { tipo: 'texto', valor: 'X' },
    estiloVisual: {},
  },
  {
    id: 'simboloO',
    categoria: 'simbolo',
    coleccion: 'clasica',
    claveNombre: 'tienda.simbolos.o',
    precio: 0,
    inicial: true,
    representacion: { tipo: 'texto', valor: 'O' },
    estiloVisual: {},
  },
  {
    id: 'simboloTriangulo',
    categoria: 'simbolo',
    coleccion: 'figuras',
    claveNombre: 'tienda.simbolos.triangulo',
    precio: 120,
    inicial: false,
    representacion: { tipo: 'texto', valor: '△' },
    estiloVisual: { grosorContorno: '0.125em' },
  },
  {
    id: 'simboloCuadrado',
    categoria: 'simbolo',
    coleccion: 'figuras',
    claveNombre: 'tienda.simbolos.cuadrado',
    precio: 120,
    inicial: false,
    representacion: { tipo: 'texto', valor: '□' },
    estiloVisual: { grosorContorno: '0.125em' },
  },
  {
    id: 'simboloEstrella',
    categoria: 'simbolo',
    coleccion: 'figuras',
    claveNombre: 'tienda.simbolos.estrella',
    precio: 120,
    inicial: false,
    representacion: { tipo: 'texto', valor: '☆' },
    estiloVisual: { grosorContorno: '0.125em' },
  },
  {
    id: 'simboloHexagono',
    categoria: 'simbolo',
    coleccion: 'figuras',
    claveNombre: 'tienda.simbolos.hexagono',
    precio: 120,
    inicial: false,
    representacion: { tipo: 'texto', valor: '⬡' },
    estiloVisual: { grosorContorno: '0.125em' },
  },
  crearTablero({
    id: 'tableroClasico',
    claveNombre: 'tienda.tableros.clasico',
    precio: 0,
    inicial: true,
    aparienciaTablero: {
      rutaImagen: null,
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 100,
      opacidadCeldas: 100,
    },
  }),
  crearTablero({
    id: 'tableroEmblema',
    claveNombre: 'tienda.tableros.emblemaXO',
    precio: 0,
    inicial: true,
    aparienciaTablero: {
      rutaImagen: '/favicon.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 62,
      opacidadCeldas: 46,
    },
  }),
  crearTablero({
    id: 'tableroTorbellino',
    claveNombre: 'tienda.tableros.torbellinoXO',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/TorbellinoXO.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 68,
      opacidadCeldas: 52,
    },
  }),
  crearTablero({
    id: 'tableroNeonTecnologico',
    claveNombre: 'tienda.tableros.neonTecnologico',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/NeonTecnologico.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 78,
      opacidadCeldas: 38,
    },
  }),
  crearTablero({
    id: 'tableroCosmos',
    claveNombre: 'tienda.tableros.cosmos',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/Cosmos.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 75,
      opacidadCeldas: 42,
    },
  }),
  crearTablero({
    id: 'tableroFuegoHielo',
    claveNombre: 'tienda.tableros.fuegoHielo',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/FuegoHielo.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 72,
      opacidadCeldas: 44,
    },
  }),
  crearTablero({
    id: 'tableroBosqueMagico',
    claveNombre: 'tienda.tableros.bosqueMagico',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/BosqueMagico.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 70,
      opacidadCeldas: 46,
    },
  }),
  crearTablero({
    id: 'tableroArcadeRetro',
    claveNombre: 'tienda.tableros.arcadeRetro',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/ArcadeRetro.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 74,
      opacidadCeldas: 40,
    },
  }),
  crearTablero({
    id: 'tableroTrianguloMistico',
    claveNombre: 'tienda.tableros.trianguloMistico',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/TrianguloMistico.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 72,
      opacidadCeldas: 42,
    },
  }),
  crearTablero({
    id: 'tableroLaberintoCuadrado',
    claveNombre: 'tienda.tableros.laberintoCuadrado',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/LaberintoCuadrado.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 78,
      opacidadCeldas: 38,
    },
  }),
  crearTablero({
    id: 'tableroEstrellaCelestial',
    claveNombre: 'tienda.tableros.estrellaCelestial',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/EstrellaCelestial.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 70,
      opacidadCeldas: 44,
    },
  }),
  crearTablero({
    id: 'tableroNucleoHexagonal',
    claveNombre: 'tienda.tableros.nucleoHexagonal',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/NucleoHexagonal.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 76,
      opacidadCeldas: 40,
    },
  }),
  crearTablero({
    id: 'tableroFestivalGeometrico',
    claveNombre: 'tienda.tableros.festivalGeometrico',
    precio: 200,
    inicial: false,
    aparienciaTablero: {
      rutaImagen: '/Tableros/FestivalGeometrico.png',
      tamanoFondo: 'cover',
      posicionFondo: 'center',
      oscurecimiento: 68,
      opacidadCeldas: 46,
    },
  }),
])

export const catalogoColores = Object.freeze(
  catalogoArticulos.filter((articulo) => articulo.categoria === 'color'),
)
export const catalogoSimbolos = Object.freeze(
  catalogoArticulos.filter((articulo) => articulo.categoria === 'simbolo'),
)
export const catalogoTableros = Object.freeze(
  catalogoArticulos.filter((articulo) => articulo.categoria === 'tablero'),
)

export const obtenerArticulosPorCategoria = (categoria) =>
  catalogoArticulos.filter((articulo) => articulo.categoria === categoria)

export const obtenerArticulo = (identificador) =>
  catalogoArticulos.find((articulo) => articulo.id === identificador) ?? null

export const coleccionesTienda = Object.freeze([
  { id: 'colores', claveNombre: 'tienda.colecciones.colores' },
  { id: 'clasica', claveNombre: 'tienda.colecciones.clasica' },
  { id: 'figuras', claveNombre: 'tienda.colecciones.figuras' },
  { id: 'elementos', claveNombre: 'tienda.colecciones.elementos' },
])

export const obtenerArticulosPorColeccion = (coleccion) =>
  catalogoArticulos.filter((articulo) => articulo.coleccion === coleccion)
