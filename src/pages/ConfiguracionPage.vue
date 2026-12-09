<template>
  <q-page class="pagina-configuracion">
    <div class="contenedor-configuracion">
      <h1 class="titulo-h1-con-icono">
        <i class="ti ti-settings icono-xl icono-primario"></i>
        {{ t('configuracion.titulo') }}
      </h1>

      <!-- Componente de configuración de usuario -->
      <ConfiguracionUsuario ref="configuracionUsuario" />

      <!-- Componente de configuración de idioma -->
      <ConfiguracionIdioma />
      <div class="seccion-privacidad">
        <h2>{{ t('privacidad.titulo') }}</h2>
        <a
          href="https://jleonn.github.io/TaTeTi/Privacidad.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ t('privacidad.politica') }}
        </a>
        <button
          v-if="opcionesPrivacidadNecesarias"
          type="button"
          class="boton-base boton-primario"
          @click="mostrarOpcionesPrivacidad"
        >
          {{ t('privacidad.opciones') }}
        </button>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import ConfiguracionUsuario from '../components/configuración/ConfiguracionUsuario.vue'
import ConfiguracionIdioma from '../components/configuración/ConfiguracionIdioma.vue'
import { usePublicidad } from '../components/Composables/usePublicidad'

const { t } = useI18n()
const route = useRoute()
const configuracionUsuario = ref(null)
const { opcionesPrivacidadNecesarias, mostrarOpcionesPrivacidad } = usePublicidad()

const enfocarConfiguracionUsuario = async () => {
  if (route.query.enfocar !== 'usuario') return
  await nextTick()
  configuracionUsuario.value?.enfocarSeccion()
}

onMounted(enfocarConfiguracionUsuario)
watch(() => route.query.solicitud, enfocarConfiguracionUsuario)
</script>

<style scoped>
.pagina-configuracion {
  background-color: var(--color-fondo);
  padding: 20px;
  overflow-y: auto;
}
.contenedor-configuracion {
  max-width: 600px;
  margin: 0 auto;
}
.seccion-privacidad {
  background-color: var(--color-fondo-alterno);
  border: 2px solid var(--color-borde-tablero);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
}
.seccion-privacidad h2 {
  font-size: 1.2rem;
  line-height: 1.4;
  margin: 0;
}
.seccion-privacidad a {
  color: var(--color-texto-principal);
}
</style>
