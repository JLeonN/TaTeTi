<template>
  <q-page class="pagina-tienda">
    <div class="contenedor-tienda">
      <header class="cabecera-tienda cabecera-con-accion">
        <div class="bloque-titulo-pagina">
          <h1 class="titulo-h1-con-icono">
            <i class="ti ti-shopping-bag icono-xl icono-primario"></i>
            <span class="texto-titulo-pagina">{{ t('tienda.titulo') }}</span>
          </h1>
          <p>{{ t('tienda.subtitulo') }}</p>
        </div>
        <router-link
          class="boton-cabecera-pagina"
          to="/inventario"
          :aria-label="t('inventario.titulo')"
          :title="t('inventario.titulo')"
        >
          <i class="ti ti-backpack"></i>
          <span class="texto-boton-cabecera">{{ t('inventario.titulo') }}</span>
        </router-link>
      </header>

      <section class="grilla-recompensas">
        <article
          ref="tarjetaRegalo"
          class="cuadro-recompensa regalo"
          :class="{ resaltada: seccionResaltada === 'regalo' }"
        >
          <i class="ti ti-gift"></i>
          <div class="contenido-recompensa">
            <h2>{{ t('tienda.regaloDiario') }}</h2>
            <strong>+{{ RECOMPENSA_DIARIA }} {{ t('puntuacion.puntos') }}</strong>
          </div>
          <button
            class="boton-cuadrado"
            type="button"
            :disabled="!regaloDisponible || procesando"
            @click="reclamarRegalo"
          >
            {{ regaloDisponible ? t('tienda.reclamar') : t('tienda.regaloReclamado') }}
          </button>
        </article>

        <article
          ref="tarjetaAnuncios"
          class="cuadro-recompensa anuncio"
          :class="{ resaltada: seccionResaltada === 'anuncios' }"
        >
          <i class="ti ti-player-play"></i>
          <div class="contenido-recompensa">
            <h2>{{ t('tienda.verAnuncio') }}</h2>
            <strong>
              +{{ RECOMPENSA_ANUNCIO }} {{ t('puntuacion.puntos') }} · {{ anunciosRestantes }}/{{
                MAXIMO_ANUNCIOS_DIARIOS
              }}
            </strong>
          </div>
          <button
            class="boton-cuadrado"
            type="button"
            :disabled="
              anunciosRestantes === 0 ||
              !recompensadoDisponible ||
              recompensadoCargando ||
              recompensadoMostrando ||
              procesando
            "
            @click="verAnuncio"
          >
            {{ recompensadoCargando ? t('tienda.cargandoAnuncio') : t('tienda.verVideo') }}
          </button>
        </article>
      </section>

      <div v-if="recompensasBloqueadas" class="aviso-bloqueo">
        <i class="ti ti-clock-exclamation"></i>
        {{ t('tienda.relojBloqueado') }}
      </div>

      <ColeccionesDesplegables :colecciones="coleccionesTraducidas">
        <template #contenido="{ coleccion }">
          <section
            v-for="categoria in categoriasColeccion(coleccion.id)"
            :key="categoria"
            class="grupo-coleccion"
          >
            <h2>
              {{
                t(
                  categoria === 'color'
                    ? 'tienda.coloresTitulo'
                    : categoria === 'simbolo'
                      ? 'tienda.simbolosTitulo'
                      : 'tienda.tablerosTitulo',
                )
              }}
            </h2>
            <div class="grilla-articulos" role="list">
              <template v-if="categoria === 'color'">
                <button
                  v-for="articulo in articulosColeccion(coleccion.id, 'color')"
                  :key="articulo.id"
                  class="cuadro-color"
                  type="button"
                  :class="{
                    adquirido: esArticuloAdquirido(articulo),
                    bloqueado: !esArticuloAdquirido(articulo) && !puedeComprarArticulo(articulo),
                    fluor: esArticuloFluor(articulo),
                  }"
                  :style="{ '--color-articulo': articulo.colorVista }"
                  :aria-label="textoAccesibleArticulo(articulo)"
                  :disabled="esArticuloAdquirido(articulo) || !puedeComprarArticulo(articulo)"
                  @click="solicitarCompra(articulo)"
                >
                  <span v-if="esArticuloFluor(articulo)" class="etiqueta-fluor">
                    <i class="ti ti-sparkles"></i>
                    FLÚOR
                  </span>
                  <span v-if="esArticuloAdquirido(articulo)" class="estado-color">
                    <i class="ti ti-check"></i>
                  </span>
                  <span v-else class="precio-color">
                    <i class="ti ti-trophy"></i>
                    <strong>{{ articulo.precio }}</strong>
                    <small>{{ t('puntuacion.puntos') }}</small>
                  </span>
                  <span class="muestra-color">
                    <FichaVisual ficha="X" :color-id="articulo.id" tamano="2.4rem" />
                    <FichaVisual ficha="O" :color-id="articulo.id" tamano="2.4rem" />
                  </span>
                </button>
              </template>
              <template v-if="categoria === 'simbolo'">
                <button
                  v-for="articulo in articulosColeccion(coleccion.id, 'simbolo')"
                  :key="articulo.id"
                  class="cuadro-color"
                  type="button"
                  :class="{
                    adquirido: esArticuloAdquirido(articulo),
                    bloqueado: !esArticuloAdquirido(articulo) && !puedeComprarArticulo(articulo),
                  }"
                  :style="{ '--color-articulo': 'var(--color-turno-activo)' }"
                  :aria-label="textoAccesibleArticulo(articulo)"
                  :disabled="esArticuloAdquirido(articulo) || !puedeComprarArticulo(articulo)"
                  @click="solicitarCompra(articulo)"
                >
                  <span v-if="esArticuloAdquirido(articulo)" class="estado-color"
                    ><i class="ti ti-check"></i
                  ></span>
                  <span v-else class="precio-color"
                    ><i class="ti ti-trophy"></i><strong>{{ articulo.precio }}</strong></span
                  >
                  <FichaVisual
                    class="muestra-simbolo"
                    ficha="X"
                    :simbolo-id="articulo.id"
                    tamano="2.4rem"
                  />
                </button>
              </template>
              <template v-if="categoria === 'tablero'">
                <button
                  v-for="articulo in articulosColeccion(coleccion.id, 'tablero')"
                  :key="articulo.id"
                  class="cuadro-color cuadro-tablero"
                  type="button"
                  :class="{
                    adquirido: esArticuloAdquirido(articulo),
                    bloqueado: !esArticuloAdquirido(articulo) && !puedeComprarArticulo(articulo),
                  }"
                  :style="{ '--color-articulo': 'var(--color-borde-tablero)' }"
                  :aria-label="textoAccesibleArticulo(articulo)"
                  :disabled="esArticuloAdquirido(articulo) || !puedeComprarArticulo(articulo)"
                  @click="solicitarCompra(articulo)"
                >
                  <span v-if="esArticuloAdquirido(articulo)" class="estado-color">
                    <i class="ti ti-check"></i>
                  </span>
                  <span v-else class="precio-color">
                    <i class="ti ti-trophy"></i>
                    <strong>{{ articulo.precio }}</strong>
                  </span>
                  <VistaPreviaTablero class="muestra-tablero-tienda" :tablero-id="articulo.id" />
                  <span class="nombre-tablero-tienda">{{ t(articulo.claveNombre) }}</span>
                </button>
              </template>
            </div>
          </section>
        </template>
      </ColeccionesDesplegables>
    </div>

    <ModalConfirmacion
      v-model="mostrarConfirmacion"
      compacto
      :titulo="t('tienda.confirmarCompra')"
      :mensaje="textoConfirmacionCompra"
      :texto-boton-cancelar="t('general.cancelar')"
      :texto-boton-aceptar="t('tienda.comprar')"
      @aceptar="confirmarCompra"
    >
      <div v-if="articuloPendiente" class="vista-previa-compra">
        <div
          class="vista-previa-color"
          :class="{ fluor: esArticuloFluor(articuloPendiente) }"
          :style="{
            '--color-articulo': articuloPendiente.colorVista ?? 'var(--color-turno-activo)',
          }"
          role="img"
          :aria-label="t(articuloPendiente.claveNombre)"
        >
          <span
            v-if="esArticuloFluor(articuloPendiente)"
            class="etiqueta-fluor etiqueta-fluor--preview"
          >
            <i class="ti ti-sparkles"></i>
            FLÚOR
          </span>
          <VistaPreviaTablero
            v-if="articuloPendiente.categoria === 'tablero'"
            class="muestra-tablero-modal"
            :tablero-id="articuloPendiente.id"
          />
          <FichaVisual
            v-else-if="articuloPendiente.categoria === 'simbolo'"
            class="muestra-simbolo"
            ficha="X"
            :simbolo-id="articuloPendiente.id"
            tamano="2.4rem"
          />
          <span v-else class="muestra-color muestra-color--preview">
            <FichaVisual ficha="X" :color-id="articuloPendiente.id" tamano="2.4rem" />
            <FichaVisual ficha="O" :color-id="articuloPendiente.id" tamano="2.4rem" />
          </span>
        </div>
      </div>
    </ModalConfirmacion>
  </q-page>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ColeccionesDesplegables from 'src/components/Tienda/ColeccionesDesplegables.vue'
import FichaVisual from 'src/components/TaTeTi/Compartido/FichaVisual.vue'
import VistaPreviaTablero from 'src/components/TaTeTi/Compartido/VistaPreviaTablero.vue'
import ModalConfirmacion from 'src/components/Modales/ModalConfirmacion.vue'
import {
  coleccionesTienda,
  obtenerArticulosPorColeccion,
  MAXIMO_ANUNCIOS_DIARIOS,
  RECOMPENSA_ANUNCIO,
  RECOMPENSA_DIARIA,
} from 'src/Servicios/Economia/CatalogoTienda'
import {
  comprarArticulo,
  inicializarEconomia,
  usarEconomia,
} from 'src/Servicios/Economia/ServicioEconomia'
import {
  actualizarDisponibilidad,
  inicializarRecompensas,
  obtenerProximoCambioRecompensas,
  reclamarRegaloDiario,
  registrarAnuncioRecompensado,
  usarRecompensas,
} from 'src/Servicios/Economia/ServicioRecompensas'
import { usePublicidad } from 'src/components/Composables/usePublicidad'

const { t } = useI18n()
const route = useRoute()
const { puntajeTotal, articulosAdquiridos, economiaDisponible } = usarEconomia()
const { estadoRecompensas, regaloDisponible, anunciosRestantes, recompensasBloqueadas } =
  usarRecompensas()
const {
  recompensadoDisponible,
  recompensadoCargando,
  recompensadoMostrando,
  prepararRecompensado,
  mostrarRecompensado,
  eliminarManejadoresRecompensado,
} = usePublicidad()
const mostrarConfirmacion = ref(false)
const articuloPendiente = ref(null)
const procesando = ref(false)
const seccionResaltada = ref('')
const tarjetaRegalo = ref(null)
const tarjetaAnuncios = ref(null)
let temporizadorResaltado = 0
let temporizadorRecompensas = 0
const MAXIMO_ESPERA_TEMPORIZADOR = 2_147_000_000

const programarActualizacionRecompensas = () => {
  window.clearTimeout(temporizadorRecompensas)
  const demora = Math.max(50, obtenerProximoCambioRecompensas() - Date.now() + 50)
  temporizadorRecompensas = window.setTimeout(
    async () => {
      await actualizarDisponibilidad()
      programarActualizacionRecompensas()
    },
    Math.min(demora, MAXIMO_ESPERA_TEMPORIZADOR),
  )
}

watch(
  () => [
    estadoRecompensas.value.fechaLocal,
    estadoRecompensas.value.periodoRegalo,
    estadoRecompensas.value.bloqueadoHasta,
  ],
  programarActualizacionRecompensas,
)

const reclamarRegalo = async () => {
  procesando.value = true
  try {
    await reclamarRegaloDiario()
  } catch {
    // La pantalla ya refleja si la recompensa no está disponible.
  } finally {
    procesando.value = false
    programarActualizacionRecompensas()
  }
}

const verAnuncio = async () => {
  procesando.value = true
  try {
    const recompensa = await mostrarRecompensado()
    if (!recompensa) throw new Error('anuncioIncompleto')
    await registrarAnuncioRecompensado()
    if (anunciosRestantes.value > 0) void prepararRecompensado()
  } catch {
    // La pantalla conserva el estado actual si el anuncio no completa recompensa.
  } finally {
    procesando.value = false
    programarActualizacionRecompensas()
  }
}

const solicitarCompra = (articulo) => {
  articuloPendiente.value = articulo
  mostrarConfirmacion.value = true
}

const confirmarCompra = async () => {
  if (!articuloPendiente.value) return
  procesando.value = true
  try {
    await comprarArticulo(articuloPendiente.value.id)
    mostrarConfirmacion.value = false
  } catch {
    // Los botones deshabilitados evitan compras inválidas en el flujo normal.
  } finally {
    procesando.value = false
  }
}

const esArticuloAdquirido = (articulo) => articulosAdquiridos.value.has(articulo.id)

const esArticuloFluor = (articulo) => articulo.id.endsWith('Fluor')

const textoConfirmacionCompra = computed(() =>
  t('tienda.confirmarCompraDescripcion', {
    articulo: articuloPendiente.value ? t(articuloPendiente.value.claveNombre) : '',
    precio: articuloPendiente.value?.precio ?? 0,
  }),
)

const puedeComprarArticulo = (articulo) =>
  !esArticuloAdquirido(articulo) && puntajeTotal.value >= articulo.precio

const ordenarArticulos = (articulos) =>
  [...articulos].sort((articuloA, articuloB) => {
    const adquiridoA = esArticuloAdquirido(articuloA)
    const adquiridoB = esArticuloAdquirido(articuloB)
    if (adquiridoA !== adquiridoB) return adquiridoA ? 1 : -1
    return articuloA.precio - articuloB.precio
  })

const coleccionesTraducidas = computed(() =>
  coleccionesTienda.map((coleccion) => ({
    ...coleccion,
    titulo: t(coleccion.claveNombre),
  })),
)
const articulosColeccion = (coleccion, categoria) =>
  ordenarArticulos(
    obtenerArticulosPorColeccion(coleccion).filter((articulo) => articulo.categoria === categoria),
  )
const categoriasColeccion = (coleccion) =>
  ['color', 'simbolo', 'tablero'].filter(
    (categoria) => articulosColeccion(coleccion, categoria).length,
  )

const textoAccesibleArticulo = (articulo) => {
  const nombre = t(articulo.claveNombre)
  if (esArticuloAdquirido(articulo)) return `${nombre}. ${t('tienda.comprado')}`
  if (!puedeComprarArticulo(articulo)) {
    return `${nombre}. ${articulo.precio} ${t('puntuacion.puntos')}. ${t('tienda.sinPuntos')}`
  }
  return `${nombre}. ${articulo.precio} ${t('puntuacion.puntos')}. ${t('tienda.comprar')}`
}

onMounted(async () => {
  await inicializarEconomia()
  await inicializarRecompensas()
  programarActualizacionRecompensas()
  if (economiaDisponible.value && anunciosRestantes.value > 0) void prepararRecompensado()
  if (route.query.resaltar === 'regalo' || route.query.resaltar === 'anuncios') {
    seccionResaltada.value = route.query.resaltar
    await nextTick()
    const tarjeta = route.query.resaltar === 'regalo' ? tarjetaRegalo.value : tarjetaAnuncios.value
    tarjeta?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    temporizadorResaltado = window.setTimeout(() => {
      seccionResaltada.value = ''
    }, 2600)
  }
})

onBeforeUnmount(() => {
  window.clearTimeout(temporizadorResaltado)
  window.clearTimeout(temporizadorRecompensas)
  void eliminarManejadoresRecompensado()
})
</script>

<style scoped>
.grilla-articulos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  gap: 10px;
}
.grupo-coleccion {
  padding: 8px 2px 4px;
}
.grupo-coleccion h2 {
  margin: 0 0 6px;
  font-size: 1rem;
  line-height: 1.25;
  text-align: center;
}

.pagina-tienda {
  padding: 10px 12px 16px;
  color: var(--color-texto-principal);
  background-color: var(--color-fondo);
}
.contenedor-tienda {
  width: min(1000px, 100%);
  margin: 0 auto;
}
.cabecera-con-accion {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}
.bloque-titulo-pagina {
  min-width: 0;
}
.cabecera-tienda p {
  margin: 0;
  color: var(--color-texto-secundario);
  font-size: 0.78rem;
  line-height: 1.15;
}
.cabecera-tienda .titulo-h1-con-icono {
  margin: 8px 0 3px;
  font-size: 1.7rem;
  line-height: 1.1;
}
.cabecera-tienda .icono-xl {
  font-size: 1.85rem;
}
.boton-cabecera-pagina {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  gap: 8px;
  min-height: 32px;
  margin-top: 7px;
  padding: 7px 11px;
  color: var(--color-texto-principal);
  background: linear-gradient(135deg, var(--color-boton), var(--color-turno-activo));
  border: none;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}
.grilla-recompensas {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  margin: 12px 0 8px;
}
.cuadro-recompensa {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 154px;
  padding: 16px 12px;
  text-align: center;
  background-color: var(--color-fondo-alterno);
  border: 1px solid var(--color-borde-tablero);
  border-radius: 16px;
}
.cuadro-recompensa > i {
  font-size: 3.15rem;
}
.cuadro-recompensa.regalo > i {
  color: var(--color-turno-activo);
}
.cuadro-recompensa.anuncio > i {
  color: var(--color-exito);
}
.contenido-recompensa h2 {
  margin: 0;
  font-size: 1rem;
  line-height: 1.1;
}
.contenido-recompensa strong {
  display: block;
  margin-top: 8px;
  color: var(--color-texto-secundario);
  font-size: 0.82rem;
  line-height: 1.15;
}
.boton-cuadrado {
  min-height: 30px;
  margin-top: 2px;
  padding: 6px 10px;
  color: var(--color-texto-principal);
  background: linear-gradient(135deg, var(--color-boton), var(--color-turno-activo));
  border: none;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
}
.boton-cuadrado:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.resaltada {
  animation: resaltar-tarjeta 0.65s ease-in-out 4;
}
.aviso-bloqueo {
  padding: 12px;
  color: var(--color-fondo);
  background-color: var(--color-turno-activo);
  border-radius: 10px;
}
.cuadro-color {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  aspect-ratio: 1;
  color: var(--color-texto-principal);
  background-color: var(--color-fondo-alterno);
  border: 1px solid var(--color-articulo);
  border-radius: 18px;
  box-shadow:
    0 0 5px color-mix(in srgb, var(--color-articulo) 45%, transparent),
    inset 0 0 9px color-mix(in srgb, var(--color-articulo) 18%, transparent);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease,
    transform 0.2s ease;
}
.cuadro-color:not(:disabled):hover {
  border-color: var(--color-turno-activo);
  transform: translateY(-2px);
}
.cuadro-color.adquirido {
  border-color: var(--color-exito);
}
.cuadro-color.fluor {
  border-color: var(--color-articulo);
  background:
    radial-gradient(
      circle at 50% 58%,
      color-mix(in srgb, var(--color-articulo) 26%, transparent) 0 24%,
      transparent 55%
    ),
    var(--color-fondo-alterno);
  box-shadow:
    0 0 7px color-mix(in srgb, var(--color-articulo) 70%, transparent),
    0 0 13px color-mix(in srgb, var(--color-articulo) 48%, transparent),
    inset 0 0 12px color-mix(in srgb, var(--color-articulo) 36%, transparent);
}
.cuadro-color.fluor::before {
  position: absolute;
  inset: 7px;
  content: '';
  border: 1px solid var(--color-articulo);
  border-radius: 13px;
  box-shadow: 0 0 6px color-mix(in srgb, var(--color-articulo) 55%, transparent);
  pointer-events: none;
}
.cuadro-color.bloqueado {
  opacity: 0.55;
  cursor: not-allowed;
}
.muestra-color {
  display: flex;
  justify-content: center;
  gap: 8px;
  font-size: 2rem;
  font-weight: bold;
}
.muestra-simbolo {
  font-size: 2.4rem;
}
.cuadro-tablero {
  flex-direction: column;
  gap: 4px;
  padding: 10px;
}
.muestra-tablero-tienda {
  width: 72px;
}
.nombre-tablero-tienda {
  max-width: 100%;
  overflow: hidden;
  font-size: 0.64rem;
  font-weight: 800;
  line-height: 1;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.etiqueta-fluor {
  position: absolute;
  left: 8px;
  bottom: 8px;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 3px 6px;
  color: var(--color-fondo);
  background-color: var(--color-turno-activo);
  border-radius: 999px;
  box-shadow: 0 0 10px var(--color-turno-activo);
  font-size: 0.58rem;
  font-weight: 900;
  line-height: 1;
}
.etiqueta-fluor i {
  font-size: 0.68rem;
}
.vista-previa-compra {
  display: flex;
  justify-content: center;
  padding-top: 2px;
}
.vista-previa-color {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96px;
  aspect-ratio: 1;
  background-color: var(--color-fondo-alterno);
  border: 1px solid var(--color-articulo);
  border-radius: 16px;
  box-shadow:
    0 0 4px color-mix(in srgb, var(--color-articulo) 38%, transparent),
    inset 0 0 8px color-mix(in srgb, var(--color-articulo) 16%, transparent);
}
.muestra-tablero-modal {
  width: 82px;
}
.vista-previa-color.fluor {
  background:
    radial-gradient(
      circle at 50% 55%,
      color-mix(in srgb, var(--color-articulo) 22%, transparent) 0 24%,
      transparent 55%
    ),
    var(--color-fondo-alterno);
  box-shadow:
    0 0 6px color-mix(in srgb, var(--color-articulo) 58%, transparent),
    0 0 10px color-mix(in srgb, var(--color-articulo) 36%, transparent),
    inset 0 0 10px color-mix(in srgb, var(--color-articulo) 30%, transparent);
}
.vista-previa-color.fluor::before {
  position: absolute;
  inset: 7px;
  content: '';
  border: 1px solid var(--color-articulo);
  border-radius: 11px;
  box-shadow: 0 0 5px color-mix(in srgb, var(--color-articulo) 45%, transparent);
  pointer-events: none;
}
.muestra-color--preview {
  font-size: 1.7rem;
}
.etiqueta-fluor--preview {
  left: 7px;
  bottom: 7px;
  padding: 3px 5px;
  font-size: 0.52rem;
}
.estado-color,
.precio-color {
  position: absolute;
  top: 8px;
  right: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 25px;
  padding: 3px 7px;
  color: var(--color-fondo);
  background: linear-gradient(135deg, var(--color-boton), var(--color-turno-activo));
  border: 1px solid var(--color-turno-activo);
  border-radius: 999px;
  box-shadow: 0 3px 8px rgba(255, 190, 11, 0.28);
  line-height: 1;
}
.estado-color {
  min-width: 25px;
  color: var(--color-fondo);
  background-color: var(--color-exito);
}
.precio-color i {
  font-size: 0.82rem;
}
.precio-color strong {
  color: var(--color-texto-principal);
  font-size: 0.8rem;
  font-weight: 800;
}
.precio-color small {
  color: var(--color-texto-principal);
  font-size: 0.62rem;
  font-weight: 700;
  opacity: 0.9;
}
@keyframes resaltar-tarjeta {
  50% {
    border-color: var(--color-turno-activo);
    box-shadow: 0 0 22px var(--color-turno-activo);
  }
}
@media (prefers-reduced-motion: reduce) {
  .resaltada {
    animation: none;
    border-color: var(--color-turno-activo);
  }
}
@media (max-width: 700px) {
  .cuadro-recompensa {
    min-height: 148px;
    padding: 14px 10px;
  }
  .texto-boton-cabecera {
    display: none;
  }
  .boton-cabecera-pagina {
    width: 34px;
    padding-right: 0;
    padding-left: 0;
  }
  .precio-color i {
    display: none;
  }
}
@media (max-width: 360px) {
  .cabecera-tienda .icono-xl {
    display: none;
  }
}
@media (max-width: 300px) {
  .texto-titulo-pagina {
    display: none;
  }
  .cabecera-tienda .icono-xl {
    display: inline-block;
  }
}
@media (max-width: 340px) {
  .grilla-recompensas {
    grid-template-columns: 1fr;
  }
}
</style>
