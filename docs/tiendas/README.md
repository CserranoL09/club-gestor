# Publicar Club Gestor en tiendas de aplicaciones (opcional)

Club Gestor ya se instala gratis desde el navegador en Android, iPhone/iPad, Windows, Mac, Linux y Chromebook
(página «Instalar la app»). Publicarla además en tiendas es **opcional**: sirve para que la encuentren buscando en la tienda,
pero no añade funciones. Nada de esto está hecho; solo está preparado lo que no cuesta dinero ni crea cuentas.

La herramienta más sencilla es **PWABuilder** (https://www.pwabuilder.com, gratuita, de Microsoft): se le da la dirección
https://cserranol09.github.io/club-gestor/ y genera el paquete de cada tienda a partir del manifest y los iconos que ya tiene la app.

| Tienda | Cuenta de desarrollador | Coste | Qué genera PWABuilder | Mantenimiento |
|---|---|---|---|---|
| Microsoft Store (Windows) | Cuenta de particular en Partner Center | Gratis para particulares (desde septiembre de 2025); empresas, pago único | Paquete MSIX | Casi nulo: la app es la web y se actualiza sola. Revisión de Microsoft solo al subir el paquete |
| Google Play (Android) | Cuenta de Play Console | Pago único de 25 US$ | App «Trusted Web Activity» (.aab) que abre la web a pantalla completa | Las cuentas personales nuevas deben hacer antes una prueba cerrada con al menos 12 testers durante 14 días seguidos; hay que mantener al día el nivel de API de Android (un paquete nuevo al año aprox.) |
| App Store (iPhone/iPad) y Mac App Store | Apple Developer Program | 99 US$ al año | Proyecto de Xcode con la web dentro | Hace falta un Mac con Xcode. Apple puede rechazar apps que «solo son una web» (norma 4.2), así que conviene añadir algo propio. Renovar cada año |

## Google Play: verificar el dominio (assetlinks.json)

Para que Android abra la app sin barra del navegador, Google comprueba un archivo en **la raíz del dominio**:
`https://cserranol09.github.io/.well-known/assetlinks.json`.

Atención: ese archivo **no va en este repositorio** (que se publica en `/club-gestor/`), sino en el repositorio
`CserranoL09/CserranoL09.github.io` (la web principal de tu usuario de GitHub). Pasos cuando decidas publicar:

1. Crea en PWABuilder el paquete de Android y apunta el nombre del paquete.
2. Crea la app en Play Console y copia la huella SHA-256 de la clave de firma.
3. Rellena `docs/tiendas/assetlinks.json` con esos dos datos.
4. Súbelo como `.well-known/assetlinks.json` al repositorio `CserranoL09.github.io` y añade allí un archivo vacío `.nojekyll`
   (si no, GitHub Pages no publica las carpetas que empiezan por punto).
5. Comprueba que se abre `https://cserranol09.github.io/.well-known/assetlinks.json`.

## Antes de publicar en cualquier tienda

- Página de política de privacidad pública (las tres tiendas la piden) y correo de contacto.
- Capturas: ya están en `icons/screens/` (escritorio y móvil).
- Revisa los textos del manifest (`name`, `description`) generados por `tools/iconos-app.mjs`.
