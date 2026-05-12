# Documentación del sitio web — Carmen Abreu Marketing

**Versión:** 1.1  
**Fecha:** mayo de 2026  
**Autor del proyecto:** desarrollo inicial para marca personal Carmen Abreu (K).

---

## 1. Objetivo

Sitio web estático multipágina de personal branding: portada con logo y accesos, más páginas por sección (inicio, sobre mí, propuesta, servicios, presupuesto, citas, contacto). Incluye formulario de presupuesto, marcador para calendario enlazado a **abeneharo@gmail.com** y pie con redes (URLs de ejemplo a sustituir).

---

## 2. Archivos del proyecto

| Archivo | Descripción |
|--------|---------------|
| `index.html` | **Portada:** logo centrado y botones que enlazan al resto de páginas. |
| `inicio.html` | Hero de bienvenida (antes sección #inicio). |
| `sobre.html` | Sobre mí. |
| `propuesta.html` | Propuesta de valor. |
| `servicios.html` | Tarjetas de servicios y precios. |
| `presupuesto.html` | Formulario de consulta (Formspree). |
| `cita.html` | Reservas: iframe de Google Calendar (URL en `js/booking-config.js`). |
| `contacto.html` | Email y enlace al formulario. |
| `styles.css` | Paleta del manual de marca, tipografías, responsive, portada y menú móvil. |
| `script.js` | Año en el pie, menú hamburguesa y validación Formspree. |
| `assets/logo-ca-mark.svg` | Logo vectorial de cabecera. |
| `js/booking-config.js` | URL pública de reserva de Google (agenda de citas) o Calendly/Cal.com. |
| `js/booking-embed.js` | Muestra el iframe cuando la URL está configurada. |
| `README.md` | Cómo subir a GitHub y activar GitHub Pages (enlaces públicos). |
| `scripts/push-github.ps1` | Script opcional de PowerShell para `git push` (edita usuario y nombre del repo). |
| `documentacion-print.html` | Guía maquetada para **Imprimir → Guardar como PDF**. |
| `DOCUMENTACION.pdf` | Opcional: `md-to-pdf` o exportar `documentacion-print.html`. |

No se requiere servidor propio para la web: cualquier hospedaje de archivos estáticos es válido.

---

## 3. Identidad visual aplicada

- **Tonos primarios:** azul oscuro `#2C416D`, azul claro `#77A1FF` (equilibrio entre seriedad y cercanía).  
- **Secundarios:** gris claro `#E5E7EB`, gris para texto `#4B5563`, blanco roto `#F9FAFB`.  
- **Acentos:** verde menta `#A4E6C8`, lavanda `#C3B1E1` (detalles y highlights suaves).  
- **Tipografías (Google Fonts):**  
  - **Montserrat** (400–800) para títulos, navegación, botones, precios y formularios.  
  - **Farsan** para texto corrido y frases memorables del tono cercano/creativo.  
- **Principios:** diseño simple, minimalista, azul predominante, limpieza visual; fotografía recomendada: natural, luminosa, con espacio en blanco y azul suave cuando se sustituya el marcador por imágenes reales.

Los logotipos finales pueden sustituir el bloque “K” del encabezado por la imagen oficial en formato SVG o PNG cuando se disponga de los archivos.

---

## 4. Contenido incluido

- **Hero:** profesión combinada y frases tipo “semilla / florecer”.  
- **Sobre mí:** roles principales y creencias de comunicación auténtica.  
- **Propuesta de valor:** texto alineado con la versión definida para la marca (conexiones auténticas, relaciones genuinas).  
- **Servicios:** tarifas del plan comercial descrito en el TFM:  
  - Redes sociales: 350 €/mes (visitas dos días por semana).  
  - Google Business: 60 € primer mes; 20 €/mes mantenimiento.  
  - Carta física: 250 € pago único.  
  - Web / menú: 450 € pago único; modificaciones adicionales 15–25 €.

Ante cambios de precios o condiciones, edita las tarjetas en `servicios.html`.

---

## 5. Formulario de consulta de presupuesto

El formulario está preparado para **Formspree** (capa gratuita razonable para sitios estáticos).

1. Crea una cuenta en [https://formspree.io](https://formspree.io) y un nuevo formulario.  
2. Copia el identificador de envío (por ejemplo `https://formspree.io/f/abcdefgh`).  
3. En `presupuesto.html`, localiza:  
   `action="https://formspree.io/f/PLACEHOLDER"`  
   y sustituye `PLACEHOLDER` por tu ID real.  
4. Guarda y vuelve a subir los archivos al hosting.

`script.js` impide el envío si sigue figurando `PLACEHOLDER`, para evitar envíos fallidos durante las pruebas.

**Campos enviados:** casillas de servicios (múltiples `name="servicio"`), nombre, email, teléfono opcional y mensaje. El asunto del correo utiliza el campo oculto `_subject`.

**Privacidad (RGPD):** el aviso bajo el formulario es orientativo. Ajusta el texto y, si procede, añade política de privacidad y casilla de consentimiento explícito según asesoramiento legal.

---

## 6. Calendario de citas y Google Calendar

La página **`cita.html`** carga un **iframe** con la URL que definas en **`js/booking-config.js`** (`GOOGLE_BOOKING_EMBED_URL`). Así las reservas se crean en el calendario que hayas enlazado al crear la agenda de citas (normalmente tu cuenta **abeneharo@gmail.com**).

### Pasos en Google Calendar

1. Entra en [Google Calendar](https://calendar.google.com) con la cuenta deseada.  
2. **Crear** → **Agenda de citas** (en algunas cuentas el nombre puede variar o no estar disponible según plan o región).  
3. Elige el calendario donde deben aparecer los eventos y configura duración y disponibilidad.  
4. En la agenda creada, usa **Compartir** / opciones de **sitio web** y copia la **URL pública de reserva**.  
5. Pégala en `js/booking-config.js` entre comillas, por ejemplo:  
   `window.GOOGLE_BOOKING_EMBED_URL = "https://calendar.google.com/calendar/appointments/schedules/…?gv=true";`  
6. El script **`js/booking-embed.js`** añade automáticamente `?gv=true` o `&gv=true` si falta en enlaces de `calendar.google.com/calendar/appointments`.

Si tu cuenta no ofrece “Agenda de citas”, usa **Calendly** o **Cal.com** conectados a Google Calendar y pega en la misma variable la URL de reserva que permita embeberse en iframe.

### Comprobar

Abre `cita.html` en el navegador (mejor con un servidor local). Con la URL bien configurada debe mostrarse el widget de reserva y ocultarse el texto de “Configura tu agenda…”.

---

## 7. Recordatorios una semana antes

- En **Google Calendar**, en *Configuración del calendario → Notificaciones de eventos*, puedes definir un recordatorio por defecto (por ejemplo “1 semana antes” por correo o notificación). Los eventos creados por la herramienta de reservas suelen heredar esas notificaciones.  
- Muchas herramientas de reservas envían además **emails automáticos** al cliente (confirmación y recordatorios). Configura allí un recordatorio a 7 días si la plataforma lo permite.  
- Revisa en la app móvil que las notificaciones del calendario estén activas.

---

## 8. Pie de página y redes sociales

Los enlaces actuales apuntan a `#`. Sustituye cada `href` en el bloque `nav.social` en **cada página HTML** que incluye el pie (mismo bloque repetido) por la URL real de Instagram, LinkedIn, TikTok, Behance u otras redes que uses. Mantén `aria-label` descriptivo para accesibilidad.

---

## 9. Cómo previsualizar en local

- Abre `index.html` (portada) o cualquier `.html` en el navegador, o  
- Desde la carpeta del proyecto, con Python instalado:  
  `python -m http.server 8080`  
  y visita `http://localhost:8080` (la portada es `index.html` por defecto).

Para pruebas del formulario hace falta el ID real de Formspree o desplegar en un dominio permitido por el proveedor.

---

## 10. Despliegue sugerido

- **Netlify** o **Vercel:** arrastra la carpeta o conecta un repositorio Git; tiempo de configuración mínimo.  
- **GitHub Pages:** publica la rama `main` en la carpeta raíz del sitio estático.

Asegúrate de que **todos** los `.html` y `assets/` estén en la raíz servida; `index.html` debe ser la entrada por defecto del hosting.

---

## 11. Generar este documento en PDF

**Recomendado (sin instalaciones):** abre `documentacion-print.html` en Chrome o Edge → **Imprimir** → **Guardar como PDF**.

En una terminal, dentro de la carpeta del proyecto (con Node.js instalado):

```bash
npx --yes md-to-pdf DOCUMENTACION.md -o DOCUMENTACION.pdf
```

Si el comando falla por permisos o red corporativa, usa siempre la exportación desde `documentacion-print.html`.

---

## 12. Mantenimiento rápido

- **Tarifas o textos de servicios:** `servicios.html`.  
- **Textos de otras secciones:** el `.html` correspondiente.  
- **Portada (botones o logo):** `index.html` y estilos `.splash*` en `styles.css`.  
- **Colores o tipografías:** variables `:root` en `styles.css`.  
- **Nuevo servicio:** tarjeta en `servicios.html` + casilla en `presupuesto.html`.  
- **Menú duplicado:** cabecera y pie se repiten en cada página; al añadir un enlace nuevo, actualiza todas las listas `<nav>` y la rejilla de la portada.

---

*Fin del documento.*
