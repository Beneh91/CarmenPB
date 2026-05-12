# Carmen Abreu — Marketing (sitio web)

Sitio estático multipágina: portada, secciones de marca, formulario de presupuesto (Formspree), citas (Google Calendar vía `js/booking-config.js`) y pie con redes.

## Ver en local

Abre `index.html` en el navegador o, desde esta carpeta:

```bash
python -m http.server 8080
```

Luego visita `http://localhost:8080`.

## Subir a GitHub (acceso público al código)

1. Crea un repositorio **vacío** y **público** en GitHub: [github.com/new](https://github.com/new)  
   - Nombre sugerido: `carmen-abreu-web`  
   - Sin marcar “Add a README” (evita conflictos al hacer el primer push).

2. En una terminal, dentro de esta carpeta (`carmen-abreu-web`):

```bash
git init
git branch -M main
git add .
git commit -m "Sitio web Carmen Abreu Marketing"
git remote add origin https://github.com/TU_USUARIO/carmen-abreu-web.git
git push -u origin main
```

Sustituye `TU_USUARIO` por tu nombre de usuario de GitHub.

3. **Enlace público al repositorio** (sustituye usuario y nombre si cambiaste el repo):

`https://github.com/TU_USUARIO/carmen-abreu-web`

## Publicar la web (GitHub Pages)

1. En el repo de GitHub: **Settings** → **Pages**.  
2. **Build and deployment** → **Source**: *Deploy from a branch*.  
3. **Branch**: `main`, carpeta **`/` (root)** → Save.  
4. En unos minutos tendrás la URL del sitio:

`https://TU_USUARIO.github.io/carmen-abreu-web/`

(Si el repositorio tiene otro nombre, el último segmento de la URL coincide con el nombre del repo.)

## Configuración pendiente

- **Formspree:** `presupuesto.html` — sustituir `PLACEHOLDER` en el `action` del formulario.  
- **Citas / Google Calendar:** `js/booking-config.js` — variable `GOOGLE_BOOKING_EMBED_URL`.  
- **Redes:** enlaces del pie en cada `.html`.

Documentación detallada: `DOCUMENTACION.md`.
