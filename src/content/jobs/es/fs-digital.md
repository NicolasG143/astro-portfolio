---
company: FS Digital
role: Software Engineer (freelance)
start: 2023
end: 2026
summary: El sitio, la wiki, el panel de cuentas y el mercado de personajes del MMORPG argentino FúriusAO, con pagos por Mercado Pago y protección contra ataques DDoS de más de 15 TB.
stack: [Next.js, Astro, React, Tailwind CSS, Drizzle ORM, MySQL, Mercado Pago, Cloudflare, NGINX]
links:
  - label: Visitar furiusao.com.ar
    url: https://furiusao.com.ar
  - label: Ver la wiki
    url: https://wiki.fsao.com.ar
  - label: Ver el mercado de personajes
    url: https://panel.fsao.com.ar/mercado
gallery:
  - src: ../../../assets/work/furiusao.webp
    alt: Página de inicio del sitio de FúriusAO
    caption: El sitio del juego.
  - src: ../../../assets/work/furiusaomercado.webp
    alt: Grilla del mercado de personajes de FúriusAO con filtros por clase, raza, nivel y precio
    caption: El mercado de personajes, con filtros por clase, raza, nivel y precio.
  - src: ../../../assets/work/furiusaomercadopj.webp
    alt: Ficha de un personaje publicado en el mercado, con precio, skills y pasos de compra
    caption: La ficha de cada personaje, con sus skills, hechizos y vida contra el promedio.
  - src: ../../../assets/work/furiusaoranking.webp
    alt: Ranking de jugadores de FúriusAO ordenado por nivel
    caption: El ranking de jugadores, por nivel, duelos, eliminaciones, torneos y quests.
  - src: ../../../assets/work/furiusaowiki.webp
    alt: Portada de la wiki de FúriusAO con las categorías del manual
    caption: La wiki oficial, con edición desde el propio sitio.
  - src: ../../../assets/work/furiusaocalculadora.webp
    alt: Calculadora de vida de la wiki comparando la vida de un personaje con el promedio
    caption: La calculadora de vida, que usa la misma fórmula que el mercado.
---

## El contexto

FúriusAO es un MMORPG 2D argentino. Me ocupo de casi todo lo que el jugador ve fuera del juego, y de la infraestructura que lo sostiene.

## Lo que hice

- **Construí un mercado de personajes con dinero real.** Los jugadores publican sus personajes y otros los compran con Mercado Pago. El vendedor vincula su cuenta por OAuth y el pago se divide entre el vendedor y la comisión de la plataforma. Cuando el pago se aprueba, el personaje pasa solo a la cuenta del comprador. Cada paso crítico se confirma por correo, las órdenes trabadas se concilian con un cron y un contracargo devuelve el personaje al vendedor. Cada venta genera su factura electrónica en ARCA.
- **Diseñé y construí el panel de cuentas** con Next.js, Drizzle ORM y MySQL. Tiene recuperación de contraseña, un PIN que se pide antes de las acciones críticas y un registro de dispositivos con alertas de seguridad.
- **Rehice el sitio del juego con Astro y Tailwind CSS.** Incluye un ranking de jugadores que se puede filtrar y ordenar, una ficha de estadísticas por personaje, el estado del servidor con los jugadores en línea y las descargas del cliente.
- **Hice la wiki oficial del juego** con Astro y Starlight. El staff edita, crea y publica páginas desde el propio sitio, sin tocar código. Tiene un mapa del mundo interactivo, catálogos generados a partir de los archivos del juego y una calculadora de vida.
- **Protegí la infraestructura.** Configuré Cloudflare para mitigar ataques DDoS de más de 15 TB. Sumé rate limiting, caché en los endpoints críticos, NGINX como reverse proxy y headers de seguridad estrictos en el VPS.
