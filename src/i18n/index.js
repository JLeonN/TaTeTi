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
  'es-AR': { titulo: 'Privacidad', opciones: 'Opciones de privacidad', politica: 'Política de privacidad' },
  'en-US': { titulo: 'Privacy', opciones: 'Privacy options', politica: 'Privacy policy' },
  'pt-BR': { titulo: 'Privacidade', opciones: 'Opções de privacidade', politica: 'Política de privacidade' },
  'fr-FR': { titulo: 'Confidentialité', opciones: 'Options de confidentialité', politica: 'Politique de confidentialité' },
  'it-IT': { titulo: 'Privacy', opciones: 'Opzioni sulla privacy', politica: 'Informativa sulla privacy' },
  'de-DE': { titulo: 'Datenschutz', opciones: 'Datenschutzoptionen', politica: 'Datenschutzerklärung' },
  'ja-JP': { titulo: 'プライバシー', opciones: 'プライバシー設定', politica: 'プライバシーポリシー' },
  'ko-KR': { titulo: '개인정보 보호', opciones: '개인정보 보호 설정', politica: '개인정보 처리방침' },
  'sv-SE': { titulo: 'Integritet', opciones: 'Integritetsalternativ', politica: 'Integritetspolicy' },
  'nb-NO': { titulo: 'Personvern', opciones: 'Personvernvalg', politica: 'Personvernerklæring' },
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
