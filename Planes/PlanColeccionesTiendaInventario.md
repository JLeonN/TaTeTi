# Plan de colecciones para tienda e inventario

## Descripción del plan

Reorganizar la tienda y el inventario existentes mediante colecciones desplegables en la misma página. Cada colección puede abrirse y cerrarse de manera independiente; varias pueden permanecer abiertas simultáneamente. Sustituir los carruseles horizontales por grillas de artículos y desplazamiento vertical de la página. Conservar la identidad visual actual de Ta-Te-Ti.

## Objetivo principal

- Facilitar la exploración de artículos por temática en teléfonos y pantallas grandes.
- Conservar las compras, los precios, el saldo, el equipamiento, las recompensas y las reglas del juego.
- Informar que se pueden combinar libremente artículos de diferentes colecciones.

## Contexto técnico verificado

- Proyecto Vue 3 y Quasar; las páginas son `src/pages/TiendaPage.vue` e `InventarioPage.vue`.
- `src/Servicios/Economia/CatalogoTienda.js` define artículos con IDs, categorías, precios, traducciones y apariencias; `ServicioEconomia.js` persiste adquisiciones y equipamiento por ID y categoría.
- `FichaVisual.vue` y `VistaPreviaTablero.vue` comparten las vistas de artículos entre tienda, inventario y otras partes de la app. Mantener sus contratos.
- La tienda usa `CarruselTienda.vue`, y el inventario usa `.carrusel-colores`; ambos requieren una grilla sin desplazamiento horizontal.
- En inventario, `equiparArticulo` impide que ambos participantes usen el mismo símbolo y, si se elige el color de la otra ficha, intercambia colores. Conservar esas reglas y los mensajes actuales.
- `src/i18n/MensajesEconomia.js` contiene los textos económicos de diez idiomas; mantener sus claves existentes cuando sigan utilizándose.
- Leer `AGENTS.md` completo antes de implementar. Respetar nombres en español, archivos nuevos en PascalCase, variables CSS existentes y UTF-8. Leo autorizó expresamente que Codex realice las comprobaciones de este plan, incluyendo pruebas y ejecución de la app cuando sean necesarias.

## Alcance

### Incluye

- Colecciones en este orden: Colores, Clásica, Figuras geométricas y Elementos.
- Tarjetas y contenidos desplegables independientes, grillas responsivas y desplazamiento vertical.
- Organización equivalente para tienda e inventario y textos traducidos.
- Mantener X/O y sus colores asignables por separado a Jugador y NEXUS; destacar el equipamiento actual y permitir combinar colecciones.

### No incluye

- Crear runas, fondos nórdicos, colección nórdica ni modificar precios existentes. Las seis runas a 150 y los fondos nórdicos a 220 son ideas acordadas para una etapa posterior.
- Cambiar mecánicas de compra, persistencia, recompensas, partidas, estadísticas ni publicar una versión.

## Mapa de cambios

| Archivo | Acción | Símbolos principales | Propósito |
| --- | --- | --- | --- |
| `src/Servicios/Economia/CatalogoTienda.js` | Modificar | `catalogoArticulos`, selectores por colección | Clasificar artículos sin cambiar su identidad ni categoría. |
| `src/components/Tienda/ColeccionesDesplegables.vue` | Crear | Props y slots de colecciones | Compartir tarjetas y despliegue independiente entre ambas páginas. |
| `src/pages/TiendaPage.vue` | Modificar | catálogos, ordenación y plantilla | Presentar compras por colección y conservar recompensas y confirmación. |
| `src/pages/InventarioPage.vue` | Modificar | equipamiento y selecciones | Presentar artículos adquiridos por colección y participante. |
| `src/i18n/MensajesEconomia.js` | Modificar | `tienda`, `inventario` | Traducir nombres y mensajes nuevos en los diez idiomas. |
| `src/components/Tienda/CarruselTienda.vue` | Eliminar solo si queda sin consumidores | `CarruselTienda` | Retirar el componente obsoleto tras comprobar sus referencias. |

## FASE 1: Clasificar el catálogo

### Objetivo

Identificar la colección de cada artículo sin alterar el contrato que usa la economía.

### Pasos de ejecución

- [ ] En `CatalogoTienda.js`, añadir a cada artículo el campo `coleccion` como cadena: `colores`, `clasica`, `figuras` o `elementos`. No modificar IDs, `categoria`, precios, `inicial`, representaciones, apariencia ni orden original.
  - `colores`: todos los artículos de categoría `color`.
  - `clasica`: `simboloX`, `simboloO`, `tableroClasico`, `tableroEmblema`, `tableroTorbellino`, `tableroNeonTecnologico`, `tableroCosmos`, `tableroBosqueMagico` y `tableroArcadeRetro`.
  - `figuras`: `simboloTriangulo`, `simboloCuadrado`, `simboloEstrella`, `simboloHexagono`, `tableroTrianguloMistico`, `tableroLaberintoCuadrado`, `tableroEstrellaCelestial`, `tableroNucleoHexagonal` y `tableroFestivalGeometrico`.
  - `elementos`: `tableroFuegoHielo`. Una colección puede no tener símbolos; no mostrar secciones vacías ni crear artículos ficticios.
- [ ] Exportar `coleccionesTienda` como arreglo congelado y ordenado de objetos `{ id, claveNombre }`, con las cuatro IDs anteriores y claves `tienda.colecciones.colores`, `clasica`, `figuras` y `elementos`. Exportar `obtenerArticulosPorColeccion(coleccion)` para filtrar `catalogoArticulos` preservando su orden. Mantener las exportaciones y categorías existentes para sus consumidores.
- [ ] Comprobar por inspección que cada artículo tiene una única colección válida y que sus identificadores siguen intactos. No alterar base de datos ni ejecutar migraciones: la colección es metadato del catálogo, no parte del equipamiento guardado.

## FASE 2: Componente de colecciones responsivo

### Objetivo

Reutilizar la misma interacción de tarjetas en tienda e inventario, con apertura múltiple.

### Pasos de ejecución

- [ ] Crear `src/components/Tienda/ColeccionesDesplegables.vue`. Recibir la prop obligatoria `colecciones` como arreglo de `{ id, titulo }`; ofrecer un slot con nombre `contenido` y la prop de slot `coleccion`, para que cada página dibuje sus artículos. No incluir lógica de compra, equipamiento ni traducciones en el componente.
- [ ] Mantener un estado reactivo local de IDs abiertas, inicialmente vacío. Al activar una cabecera, alternar solo su ID; abrir o cerrar una colección nunca cambia las demás. El estado no necesita persistir entre páginas o reinicios.
- [ ] Renderizar cada cabecera como botón con título, indicador de apertura, `aria-expanded` y `aria-controls` enlazado a un panel con ID único dentro de cada instancia. Permitir operación con teclado y mostrar foco visible. No usar diálogo, navegación ni acordeón exclusivo.
- [ ] Animar apertura y cierre suavemente, manteniendo el contenido en el flujo normal y sin altura fija que corte artículos; respetar `prefers-reduced-motion`. Evitar saltos y desbordamientos horizontales al cambiar el tamaño de pantalla.
- [ ] En teléfono, mostrar tarjetas apiladas de ancho completo. En pantallas amplias, distribuir cabeceras de apariencia aproximadamente cuadrada en columnas; colocar el contenido expandido a lo ancho bajo la fila correspondiente. Si hay varias abiertas en una fila, presentar sus paneles en orden de colección y mantener cada uno independiente. Una implementación puede usar filas responsivas explícitas o distribución equivalente, siempre conservando orden, foco y estado al cambiar de ancho.
- [ ] Usar variables de `src/css/Variables.css`, estilos compactos y patrones existentes; no introducir colores nuevos ni dependencias. Las tarjetas de colección son controles, no las tarjetas individuales de artículos.

## FASE 3: Integrar la tienda

### Objetivo

Reemplazar los carruseles por colecciones y conservar el flujo completo de la tienda.

### Pasos de ejecución

- [ ] En `TiendaPage.vue`, sustituir `CarruselTienda` por `ColeccionesDesplegables`, usando `coleccionesTienda`, nombres traducidos y `obtenerArticulosPorColeccion`. Mantener arriba el encabezado, acceso al inventario, saldo visible en el layout, regalo diario, anuncios, estados, `seccionResaltada` y navegación desde estadísticas.
- [ ] Dentro de Colores, mostrar todos los colores como artículos en una grilla que se ajusta al ancho, conservando las vistas `FichaVisual` de X y O, precios, distinción flúor y estado de compra. En las demás colecciones, agrupar primero símbolos y luego tableros cuando existan, usando sus vistas actuales. No mostrar etiquetas de grupo sin artículos.
- [ ] Conservar `ordenarArticulos` y su ordenación actual de disponibles y adquiridos dentro de cada grupo; no perder identificadores, nombres accesibles, estados deshabilitados, puntos insuficientes ni confirmación y mensajes de compra. La grilla debe permitir ver todos los artículos mediante scroll vertical, sin carrusel ni desplazamiento horizontal.
- [ ] Quitar estilos e importaciones de carrusel que dejen de utilizarse. Buscar referencias a `CarruselTienda.vue`; eliminarlo únicamente si ya no tiene consumidores.

## FASE 4: Integrar el inventario

### Objetivo

Permitir equipar los artículos adquiridos por colección sin restringir combinaciones.

### Pasos de ejecución

- [ ] En `InventarioPage.vue`, conservar la tarjeta `Equipado`, las dos fichas visuales, identificación de Jugador por su nombre y de NEXUS, selección de ficha preferida, color y tablero equipado. La identificación debe seguir claramente visible; no sustituir las figuras por simples muestras de color.
- [ ] Añadir un mensaje traducido y visible que indique que fichas y tableros de distintas colecciones pueden combinarse libremente. Mantener los mensajes de estado accesibles y su manejo de errores.
- [ ] Integrar `ColeccionesDesplegables` con las mismas cuatro colecciones y orden de la tienda. Filtrar por `articulosAdquiridos`: el inventario nunca ofrece equipar un artículo no comprado. Mantener visibles las tarjetas sin artículos adquiridos y mostrar un estado vacío traducido dentro de ellas.
- [ ] En Colores, presentar una grilla para cada participante, en el orden de `fichasParticipantes`; reutilizar `tituloSeleccion`, `FichaVisual`, `equipar`, estilos de color, indicador flúor y resaltado activo. En Clásica y Figuras, mostrar por separado las figuras adquiridas para Jugador y NEXUS, con los avisos de símbolo en uso; debajo, mostrar la grilla de tableros adquiridos de esa colección. En Elementos mostrar solo tableros disponibles. Ocultar subsecciones que no correspondan a la colección.
- [ ] Preservar `equiparTableroSeleccionado`, `simboloEnUso`, `textoSimboloEnUso`, etiquetas accesibles y la directiva de texto que se desplaza si desborda cuando continúe siendo necesaria. No permitir seleccionar el mismo símbolo para ambas fichas; mantener el intercambio automático de colores existente.
- [ ] Reemplazar `.carrusel-colores` y sus propiedades de scroll horizontal por grillas adaptables sin corte ni desbordamiento. Todas las selecciones deben estar disponibles mediante scroll vertical normal, y una compra nueva debe aparecer al volver al inventario sin alterar otros artículos equipados.

## FASE 5: Traducciones y revisión de integraciones

### Objetivo

Mantener la aplicación coherente en todos sus idiomas y rutas conectadas.

### Pasos de ejecución

- [ ] En `MensajesEconomia.js`, añadir nombres naturales de las cuatro colecciones y textos para secciones, mensaje de combinación y colección vacía en `es-AR`, `en-US`, `pt-BR`, `fr-FR`, `it-IT`, `de-DE`, `ja-JP`, `ko-KR`, `sv-SE` y `nb-NO`. Mantener nombres de participantes y claves vigentes usadas en otros módulos.
- [ ] Revisar `EstadisticasPage.vue`, `InvitacionTienda.js`, `ServicioEconomia.js`, `FichaVisual.vue` y `PresentacionTableros.js` para confirmar que sus contratos por categoría y ID permanecen compatibles; modificar estos consumidores solo si el cambio de interfaz exige una integración concreta.
- [ ] Verificar que el acceso a regalo y anuncios desde estadísticas sigue apuntando al elemento correcto y que el diálogo de compra, los errores y el saldo siguen funcionando al abrir o cerrar colecciones.

## FASE TESTING

### Objetivo

Codex es responsable de ejecutar y revisar las comprobaciones de este plan. Priorizar el navegador disponible en Codex, incluso para tamaños de teléfono; utilizar el teléfono de prueba solamente cuando el comportamiento requiera un dispositivo Android real. Pedir intervención de Leo únicamente cuando sea indispensable una acción física que Codex no pueda realizar, e informar los resultados y cualquier limitación.

### Comprobaciones automatizadas

- [x] Ejecutar `npm test`, `npm run probar-estadisticas`, `npm run validar-idiomas` y `npm run lint`; investigar y resolver fallos relacionados con los cambios, informando cualquier fallo ajeno que no pueda resolverse dentro del alcance.

### Verificaciones funcionales a cargo de Codex

- [ ] Usar el navegador de Codex y la aplicación local para ejecutar los siguientes escenarios; iniciar la aplicación si hace falta. Utilizar datos de prueba y evitar alterar compras o saldos reales sin necesidad.

- [ ] Abrir dos colecciones, cerrar una y confirmar que la otra permanece abierta; repetir con Colores y en ambas páginas.
- [ ] Revisar que todos los artículos existentes aparecen una sola vez en la colección indicada, con sus precios, compras, estados y saldo previos intactos.
- [ ] Comprar un artículo con saldo suficiente; comprobar confirmación, descuento único y aparición en inventario. Revisar fondos insuficientes, artículos ya adquiridos y error de economía.
- [ ] Cambiar colores y figuras para Jugador y NEXUS, verificar intercambio de colores, bloqueo de símbolo compartido, ficha preferida y conservación tras reiniciar. Combinar una figura de una colección con un tablero de otra y comprobar partida y resultado.
- [ ] Verificar regalo diario, anuncios y enlaces de estadísticas; revisar etiquetas accesibles, navegación por teclado, foco y preferencia de movimiento reducido.
- [ ] Revisar los diez idiomas y el estado vacío de una colección sin compras; confirmar que no aparecen artículos ficticios ni títulos de grupos sin contenido.

### Casos responsivos y dispositivo real

- [ ] En teléfono, revisar tarjetas apiladas, varias abiertas, grillas legibles y desplazamiento vertical sin scroll horizontal.
- [ ] En web y escritorio, comprobar tarjetas en columnas y paneles bajo su fila, múltiples aperturas, orden visual y de teclado, y cambio de ancho con colecciones abiertas.
- [ ] Recurrir al teléfono Android de prueba solo si existe un comportamiento que no pueda verificarse adecuadamente en el navegador, por ejemplo un problema específico del WebView o de interacción táctil real. Si fuera necesario, preparar e instalar una versión de prueba siguiendo las instrucciones aplicables y verificar el escenario en el dispositivo.
- [ ] Solicitar a Leo solo las comprobaciones que requieran intervención física inevitable, como operar una cámara cuando Codex no pueda hacerlo, y explicar qué falta verificar.

## Progreso del plan

- [ ] Fase 1: Clasificar el catálogo.
- [ ] Fase 2: Componente de colecciones responsivo.
- [ ] Fase 3: Integrar la tienda.
- [ ] Fase 4: Integrar el inventario.
- [ ] Fase 5: Traducciones y revisión de integraciones.
- [ ] Fase Testing.

Fecha de creación: 28 de noviembre de 2026
Fecha de última actualización: 28 de noviembre de 2026
Estado: EN PROCESO
