# Barberías Inteligentes – Landing Page

Este proyecto contiene la landing page de ventas para el sistema de reservas de barberías.

## 📂 Contenido
- `index.html` — Página principal
- `styles.css` — Estilos visuales
- `script.js` — Lógica del formulario (WhatsApp + Google Sheets)
- `logo-ym2capital.png` — Logo de ejemplo (reemplazar por el tuyo)
- `favicon.svg` — Ícono
- `og-image.png` — Imagen de vista previa para compartir en redes
- `apps_script_leads.gs` — Script para Google Apps Script (captura de leads en Google Sheets)

## 🚀 Cómo usar

### 1. Configurar tu Google Sheet y Apps Script
1. Crea un Google Sheet vacío (por ejemplo “Leads Barbería”).
2. Copia el ID del Sheet (lo que está entre `/d/` y `/edit` en la URL).
3. Abre [script.google.com](https://script.google.com) y crea un proyecto nuevo.
4. Copia el contenido de `apps_script_leads.gs`.
5. Sustituye en el script la constante `SHEET_ID` por el ID de tu Google Sheet.
6. Haz **Deploy > New deployment > Web App** y selecciona:
   - Ejecutar como: *Tú*
   - Acceso: *Anyone*
7. Copia la URL que termina en `/exec`.

### 2. Configurar el landing
En `script.js` edita:
```js
const CONFIG = {
  WHATSAPP_NUMBER: '5989TU_NUMERO',        // tu número en formato internacional (sin + ni 00)
  LEADS_ENDPOINT: 'URL_DE_TU_WEB_APP'      // la URL del paso anterior
};
```

### 3. Subir la landing online
Puedes publicar el sitio gratis en plataformas como:
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- GitHub Pages

Pasos típicos en Netlify:
1. Entra a netlify.com y crea una cuenta gratis.
2. Arrastra y suelta la carpeta completa del proyecto en el dashboard.
3. Netlify te dará un enlace público inmediato.

### 4. Personalización
- Reemplaza `logo-ym2capital.png` por tu logo real (mismo nombre/ubicación).
- Cambia textos, precios o monedas directamente en `index.html`.
- Edita colores en `styles.css` (usa las variables `--brand`, `--primary`, `--accent`).

### 5. Probar
1. Abre tu landing publicada.
2. Completa el formulario de demo.
3. Se abrirá WhatsApp con el mensaje prellenado.
4. Verifica que los datos también aparezcan en tu Google Sheet.

---

💈 Hecho con amor y código por YM2Capital.
