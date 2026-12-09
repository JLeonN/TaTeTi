# Memoria del proyecto

Este archivo conserva decisiones y aprendizajes útiles para trabajos futuros en TaTeTi. Git guarda el historial y `Planes/` conserva los planes.

## Cómo mantener esta memoria

- Anotar información útil para decisiones futuras que sea difícil de recuperar rápidamente del código.
- Indicar fecha y archivos relacionados cuando aporten contexto.
- Verificar cada entrada antes de usarla; corregirla o quitarla si dejó de ser cierta.
- Sustituir información antigua por una síntesis vigente y mantener el archivo idealmente por debajo de 100 líneas.
- No guardar secretos, credenciales, datos personales ni copias extensas de otros documentos.

## Puntos de referencia

- Las reglas obligatorias están en `AGENTS.md` y tienen prioridad sobre esta memoria.
- Los planes se encuentran en `Planes/`.
- La versión actual se consulta en `package.json`.

## Decisiones y aprendizajes

- 2026-11-28: Las imágenes de `public/Tableros/` se guardan en una carpeta PascalCase por colección; las futuras colecciones deben seguir la misma organización. Las rutas se definen en `src/Servicios/Economia/CatalogoTienda.js`.

- 2026-12-09: Leo indica que la depuración y el control ADB del POCO de pruebas funcionan normalmente; `adb devices` detectó el dispositivo y `adb shell input tap` finalizó sin error. Android está en `src-capacitor/android`; el instalador genérico espera `android/` en la raíz. Para pruebas, compilar con publicidad de prueba y restaurar la configuración original.
- 2026-11-28: Se adopta una memoria breve y revisable para conservar contexto útil entre trabajos, sin duplicar el historial de Git ni los planes.
