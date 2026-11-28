<template>
  <span
    class="ficha-visual"
    :class="`ficha-${fichaNormalizada.toLowerCase()}`"
    :style="estiloFicha"
    :role="etiquetaAccesible ? 'img' : undefined"
    :aria-label="etiquetaAccesible || undefined"
    :aria-hidden="etiquetaAccesible ? undefined : 'true'"
  >
    <svg v-if="trazosIcono" class="icono-ficha" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path v-for="trazo in trazosIcono" :key="trazo" :d="trazo" />
    </svg>
    <template v-else>{{ representacionVisible }}</template>
  </span>
</template>

<script setup>
import { computed } from 'vue'
import { obtenerArticulo } from 'src/Servicios/Economia/CatalogoTienda'
import { usarEconomia } from 'src/Servicios/Economia/ServicioEconomia'

const props = defineProps({
  ficha: {
    type: String,
    default: 'X',
  },
  colorId: {
    type: String,
    default: '',
  },
  simboloId: {
    type: String,
    default: '',
  },
  tamano: {
    type: String,
    default: '',
  },
  etiquetaAccesible: {
    type: String,
    default: '',
  },
})

const { equipamiento } = usarEconomia()
const fichaNormalizada = computed(() => (props.ficha === 'O' ? 'O' : 'X'))
const articuloColor = computed(() =>
  obtenerArticulo(props.colorId || equipamiento.value[fichaNormalizada.value]?.color),
)
const articuloSimbolo = computed(() =>
  obtenerArticulo(props.simboloId || equipamiento.value[fichaNormalizada.value]?.simbolo),
)
const representacionVisible = computed(
  () => articuloSimbolo.value?.representacion?.valor ?? fichaNormalizada.value,
)
const iconosElementos = {
  fuego: ['M12 3c1 4-2 5-2 8-2-1-2-3-2-4-3 3-4 5-4 8a8 8 0 0 0 16 0c0-4-3-8-8-12Z', 'M12 13c-2 2-3 3-3 5a3 3 0 0 0 6 0c0-2-1-3-3-5Z'],
  hielo: ['M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7', 'm9 4 3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4'],
  agua: ['M12 3C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-12Z', 'M8 15c0 2 1 3 3 4'],
  viento: ['M3 8h12c4 0 4-5 1-5-2 0-3 1-3 2', 'M2 12h17c4 0 4 5 1 5-2 0-3-1-3-2', 'M4 16h8c4 0 4 5 1 5-2 0-3-1-3-2'],
  tierra: ['M2 20 9 5l4 8 2-3 7 10H2Z', 'm6.5 10 2.5 2 2-1.5M14 14l2 1 1.5-1'],
  rayo: ['M13 2 4 14h7l-1 8 10-13h-7l0-7Z'],
  fehu: ['M8 3v18M8 8l9-4M8 14l9-4'],
  raidho: ['M7 3v18M7 3l9 4-9 5 10 9'],
  algiz: ['M12 21V3M12 12 5 5M12 12l7-7'],
  othala: ['M12 3 5 10l7 7 7-7-7-7ZM8 14l-4 7M16 14l4 7'],
  tiwaz: ['M12 3v18M5 10l7-7 7 7'],
  berkano: ['M7 3v18M7 3l9 5-9 4M7 12l9 4-9 5'],
}
const trazosIcono = computed(() =>
  articuloSimbolo.value?.representacion?.tipo === 'icono'
    ? iconosElementos[articuloSimbolo.value.representacion.valor]
    : null,
)
const estiloFicha = computed(() => {
  const estilos = {}
  if (props.tamano) estilos.fontSize = props.tamano
  if (props.colorId && articuloColor.value?.colorVista) {
    const color = articuloColor.value.colorVista
    const sombraBase = '0 2px 3px rgba(0, 0, 0, 0.35)'
    const sombraFluor =
      articuloColor.value.id === 'blancoFluor'
        ? '0 0 6px #8beeff, 0 0 14px #8beeff, 0 0 24px #8beeff'
        : `0 0 5px ${color}, 0 0 12px ${color}, 0 0 22px ${color}`
    estilos.color = color
    estilos.WebkitTextFillColor = color
    estilos.textShadow = articuloColor.value.id.endsWith('Fluor')
      ? `${sombraFluor}, ${sombraBase}`
      : sombraBase
  }
  if (articuloSimbolo.value?.estiloVisual?.grosorContorno) {
    estilos.WebkitTextStroke = `${articuloSimbolo.value.estiloVisual.grosorContorno} currentColor`
    estilos.paintOrder = 'stroke fill'
  }
  if (trazosIcono.value) {
    estilos.filter = articuloColor.value?.id.endsWith('Fluor')
      ? 'drop-shadow(0 0 4px currentColor) drop-shadow(0 0 8px currentColor)'
      : 'drop-shadow(0 2px 2px rgba(0, 0, 0, 0.35))'
  }
  return estilos
})
</script>

<style scoped>
.ficha-visual {
  display: inline-block;
  font-weight: 900;
  line-height: 1;
  user-select: none;
}
.icono-ficha {
  display: block;
  width: 1em;
  height: 1em;
}
.ficha-x {
  color: var(--color-ficha-x);
  text-shadow: var(--sombra-ficha-x);
}
.ficha-o {
  color: var(--color-ficha-o);
  text-shadow: var(--sombra-ficha-o);
}
</style>
