import { Preferences } from '@capacitor/preferences'
import { catalogoArticulos } from './CatalogoTienda.js'

const CLAVE_INVITACION = 'invitacionTienda'
const PARTIDAS_PARA_SUGERENCIA = 10
const DERROTAS_PARA_INVITACION = 3

export const calcularInvitacionTienda = (estado, resultado, saldo, adquiridos) => {
  const partidas = Math.min(PARTIDAS_PARA_SUGERENCIA, (estado.partidas || 0) + 1)
  const derrotas = (estado.derrotas || 0) + (resultado === 'derrota' ? 1 : 0)
  const disponibles = catalogoArticulos.filter((articulo) => !adquiridos.has(articulo.id))
  const siguienteEstado = { partidas, derrotas: derrotas % DERROTAS_PARA_INVITACION }
  if (!disponibles.length) return { estado: siguienteEstado, mensaje: '' }

  if (resultado === 'victoria' && partidas >= PARTIDAS_PARA_SUGERENCIA) {
    const articulo =
      disponibles.find((item) => item.categoria === 'tablero' && item.precio <= saldo) ||
      disponibles.find((item) => item.categoria === 'simbolo' && item.precio <= saldo)
    if (articulo) {
      siguienteEstado.partidas = 0
      return { estado: siguienteEstado, mensaje: articulo.categoria }
    }
  }
  if (resultado === 'victoria' || resultado === 'empate') {
    return { estado: siguienteEstado, mensaje: 'general' }
  }
  if (resultado === 'derrota' && derrotas >= DERROTAS_PARA_INVITACION) {
    return { estado: siguienteEstado, mensaje: 'derrota' }
  }
  return { estado: siguienteEstado, mensaje: '' }
}

export const registrarInvitacionTienda = async (resultado, saldo, adquiridos) => {
  let estado = {}
  try {
    const guardado = await Preferences.get({ key: CLAVE_INVITACION })
    estado = guardado.value ? JSON.parse(guardado.value) : {}
  } catch (error) {
    console.error('Error al leer el contador de invitaciones:', error)
  }
  const invitacion = calcularInvitacionTienda(estado, resultado, saldo, adquiridos)
  try {
    await Preferences.set({ key: CLAVE_INVITACION, value: JSON.stringify(invitacion.estado) })
  } catch (error) {
    console.error('Error al guardar el contador de invitaciones:', error)
  }
  return invitacion.mensaje
}
