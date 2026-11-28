<template>
  <div class="colecciones">
    <template v-for="coleccion in colecciones" :key="coleccion.id">
      <button
        class="tarjeta-coleccion"
        :class="[{ activa: abiertas.has(coleccion.id) }, `coleccion-${coleccion.id}`]"
        type="button"
        :aria-expanded="abiertas.has(coleccion.id)"
        :aria-controls="`${identificador}-${coleccion.id}`"
        @click="alternar(coleccion.id)"
      >
        <span class="arte-coleccion" aria-hidden="true">
          <template v-if="coleccion.id === 'colores'"><span>X</span><span>O</span></template>
          <template v-else-if="coleccion.id === 'clasica'"><span>X</span><span>O</span></template>
          <template v-else-if="coleccion.id === 'figuras'"><span>☆</span><span>△</span></template>
          <template v-else-if="coleccion.id === 'elementos'"><i class="ti ti-flame"></i><i class="ti ti-snowflake"></i></template>
          <template v-else-if="coleccion.id === 'nordica'"><svg class="arte-runa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v18M8 8l9-4M8 14l9-4" /></svg><svg class="arte-runa" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V3M12 12 5 5M12 12l7-7" /></svg></template>
        </span>
        <span class="titulo-coleccion">{{ coleccion.titulo }}</span>
        <i class="ti indicador-coleccion" :class="abiertas.has(coleccion.id) ? 'ti-chevron-up' : 'ti-chevron-down'"></i>
      </button>
      <div
        :id="`${identificador}-${coleccion.id}`"
        class="contenedor-panel"
        :class="{ abierto: abiertas.has(coleccion.id) }"
        :inert="!abiertas.has(coleccion.id)"
      >
        <div class="interior-panel">
          <slot name="contenido" :coleccion="coleccion"></slot>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, useId } from 'vue'

defineProps({ colecciones: { type: Array, required: true } })
const identificador = useId()
const abiertas = ref(new Set())
const alternar = (id) => {
  const siguientes = new Set(abiertas.value)
  if (siguientes.has(id)) siguientes.delete(id)
  else siguientes.add(id)
  abiertas.value = siguientes
}
</script>

<style scoped>
.colecciones {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  column-gap: 8px;
  margin-top: 12px;
}
.tarjeta-coleccion {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  min-height: 62px;
  margin-top: 8px;
  padding: 16px;
  overflow: hidden;
  color: var(--color-texto-principal);
  background: var(--color-fondo-alterno);
  border: 1px solid var(--color-borde-tablero);
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 800;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.tarjeta-coleccion.activa {
  border-color: var(--color-turno-activo);
  box-shadow: 0 0 10px color-mix(in srgb, var(--color-turno-activo) 30%, transparent);
}
.titulo-coleccion,
.indicador-coleccion {
  position: relative;
  z-index: 1;
}
.titulo-coleccion {
  text-shadow: 0 1px 4px var(--color-fondo);
}
.arte-coleccion {
  position: absolute;
  top: 50%;
  right: 28px;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 5rem;
  font-weight: 900;
  line-height: 1;
  opacity: 0.32;
  pointer-events: none;
  transform: translateY(-50%) rotate(-16deg);
}
.arte-coleccion > :first-child {
  color: var(--color-catalogo-rojo);
}
.arte-coleccion > :last-child {
  color: var(--color-catalogo-azul);
}
.coleccion-colores .arte-coleccion > :first-child {
  color: var(--color-catalogo-amarillo);
}
.coleccion-colores .arte-coleccion > :last-child {
  color: var(--color-catalogo-verde);
}
.coleccion-figuras .arte-coleccion > :first-child {
  color: var(--color-catalogo-amarillo);
}
.coleccion-figuras .arte-coleccion > :last-child {
  color: var(--color-catalogo-magenta);
}
.coleccion-elementos .arte-coleccion > :first-child {
  color: var(--color-catalogo-naranja);
}
.coleccion-elementos .arte-coleccion > :last-child {
  color: var(--color-catalogo-turquesa);
}
.coleccion-nordica .arte-coleccion > :first-child {
  color: var(--color-catalogo-turquesa);
}
.coleccion-nordica .arte-coleccion > :last-child {
  color: var(--color-catalogo-blanco);
}
.arte-runa {
  width: 1em;
  height: 1em;
}
.tarjeta-coleccion:focus-visible {
  outline: 2px solid var(--color-turno-activo);
  outline-offset: 2px;
}
.contenedor-panel {
  display: grid;
  grid-template-rows: 0fr;
  min-width: 0;
  transition: grid-template-rows 0.25s ease;
}
.contenedor-panel.abierto {
  grid-template-rows: 1fr;
}
.interior-panel {
  min-height: 0;
  overflow: hidden;
}
@media (min-width: 700px) {
  .colecciones {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .tarjeta-coleccion {
    min-height: 100px;
    order: 0;
  }
  .arte-coleccion {
    right: 8px;
    font-size: 5.5rem;
  }
  .contenedor-panel {
    grid-column: 1 / -1;
    order: 1;
  }
  .tarjeta-coleccion {
    transition: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .contenedor-panel {
    transition: none;
  }
}
</style>
