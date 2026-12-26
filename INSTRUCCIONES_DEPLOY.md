# 🚀 Cómo publicar "Aprendiendo a amarte" en GitHub Pages (en 2 minutos)

Tu proyecto ya está configurado con `base: './'` en `vite.config.js`, por lo que funcionará correctamente en cualquier dirección de GitHub Pages (`https://tu-usuario.github.io/nombre-del-repo/`).

---

## Paso 1: Personalizar tus textos y fotos (opcional antes de subir)
1. **Textos, nombres, cartas, razones, canciones y promesas:**
   Edita únicamente el archivo:
   ```
   src/data/content.js
   ```
2. **Fotos Polaroid:**
   Guarda tus fotos en:
   ```
   public/assets/fotos/
   ```
   Con los nombres `foto1.jpg`, `foto2.jpg`, ..., `foto6.jpg` (lee `public/assets/fotos/README.txt` para más detalles).

---

## Paso 2: Generar la versión lista para publicar
Abre una terminal dentro de esta carpeta y ejecuta:

```bash
npm install
npm run build
```

> **Nota para Windows PowerShell:** si ves un error de permisos con `npm.ps1`, usa `npm.cmd install` y `npm.cmd run build`.

Esto creará la carpeta `dist/` con la página lista y optimizada.

---

## Paso 3: Subir a GitHub y activar GitHub Pages

### Opción A — La más rápida (con GitHub Desktop o web)
1. Crea un repositorio nuevo en GitHub (por ejemplo: `aprendiendo-a-amarte`).
2. Sube el contenido de la carpeta **`dist/`** (o usa la Opción B para subir todo el proyecto con despliegue automático).
3. En tu repositorio en GitHub ve a:
   **Settings → Pages → Build and deployment → Source: Deploy from a branch**.
4. Selecciona la rama **`main`** y carpeta **`/ (root)`**, luego pulsa **Save**.
5. Espera ~1 minuto y abre el enlace que te muestra GitHub arriba.

### Opción B — Automático con GitHub Actions (recomendado si vas a seguir editando)
1. Sube todo el proyecto al repositorio `aprendiendo-a-amarte`.
2. Crea el archivo `.github/workflows/deploy.yml` con el flujo estándar de Vite para GitHub Pages (en **Settings → Pages → Source: GitHub Actions**).
3. Cada vez que actualices `src/data/content.js` o agregues fotos en `public/assets/fotos/`, la web se reconstruirá y publicará sola.

---

## Vista previa local antes de publicar
Para verla en tu computadora en cualquier momento:
```bash
npm.cmd run dev
```
Y abre el enlace local (`http://localhost:5173`) que aparece en la consola.
