import deDE from './DeDE/Index.js'
import enUS from './EnUS/Index.js'
import esAR from './EsAR/Index.js'
import frFR from './FrFR/Index.js'
import itIT from './ItIT/Index.js'
import jaJP from './JaJP/Index.js'
import koKR from './KoKR/Index.js'
import nbNO from './NbNO/Index.js'
import ptBR from './PtBR/Index.js'
import svSE from './SvSE/Index.js'
import mensajesEconomia from './MensajesEconomia.js'
import mensajesInvitacionTienda from './MensajesInvitacionTienda.js'
import { idiomasHabilitados } from './ConfiguracionIdiomas'

const mensajesPrivacidad = {
  'es-AR': { titulo: 'Privacidad de anuncios', opciones: 'Opciones de privacidad' },
  'en-US': { titulo: 'Ad privacy', opciones: 'Privacy options' },
  'pt-BR': { titulo: 'Privacidade dos anúncios', opciones: 'Opções de privacidade' },
  'fr-FR': { titulo: 'Confidentialité des annonces', opciones: 'Options de confidentialité' },
  'it-IT': { titulo: 'Privacy degli annunci', opciones: 'Opzioni sulla privacy' },
  'de-DE': { titulo: 'Datenschutz für Werbung', opciones: 'Datenschutzoptionen' },
  'ja-JP': { titulo: '広告のプライバシー', opciones: 'プライバシー設定' },
  'ko-KR': { titulo: '광고 개인정보 보호', opciones: '개인정보 보호 설정' },
  'sv-SE': { titulo: 'Annonsintegritet', opciones: 'Integritetsalternativ' },
  'nb-NO': { titulo: 'Personvern for annonser', opciones: 'Personvernvalg' },
}

const mensajesPorIdioma = {
  'es-AR': { ...esAR, ...mensajesEconomia['es-AR'], ...mensajesInvitacionTienda['es-AR'] },
  'en-US': { ...enUS, ...mensajesEconomia['en-US'], ...mensajesInvitacionTienda['en-US'] },
  'pt-BR': { ...ptBR, ...mensajesEconomia['pt-BR'], ...mensajesInvitacionTienda['pt-BR'] },
  'fr-FR': { ...frFR, ...mensajesEconomia['fr-FR'], ...mensajesInvitacionTienda['fr-FR'] },
  'it-IT': { ...itIT, ...mensajesEconomia['it-IT'], ...mensajesInvitacionTienda['it-IT'] },
  'de-DE': { ...deDE, ...mensajesEconomia['de-DE'], ...mensajesInvitacionTienda['de-DE'] },
  'ja-JP': { ...jaJP, ...mensajesEconomia['ja-JP'], ...mensajesInvitacionTienda['ja-JP'] },
  'ko-KR': { ...koKR, ...mensajesEconomia['ko-KR'], ...mensajesInvitacionTienda['ko-KR'] },
  'sv-SE': { ...svSE, ...mensajesEconomia['sv-SE'], ...mensajesInvitacionTienda['sv-SE'] },
  'nb-NO': { ...nbNO, ...mensajesEconomia['nb-NO'], ...mensajesInvitacionTienda['nb-NO'] },
}

const codigosSinMensajes = idiomasHabilitados
  .map((idioma) => idioma.codigoApp)
  .filter((codigo) => !mensajesPorIdioma[codigo])

if (codigosSinMensajes.length > 0) {
  throw new Error(`Faltan mensajes para los idiomas: ${codigosSinMensajes.join(', ')}`)
}

export default Object.fromEntries(
  idiomasHabilitados.map((idioma) => [
    idioma.codigoApp,
    { ...mensajesPorIdioma[idioma.codigoApp], privacidad: mensajesPrivacidad[idioma.codigoApp] },
  ]),
)
