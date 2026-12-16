# Prototipo web Metrotec (IM2-I199): Astro + Pages CMS

Prototipo chico para probar cómo cargaría Vicky las novedades y los avisos. No es el diseño final:
toma la línea de la propuesta 12 (Horizonte) solo para que se vea prolijo.

- **Astro** arma el sitio como HTML plano (carpeta `dist/`). En el hosting no corre nada.
- **Novedades**: un archivo `.md` por nota en `src/content/novedades/`. Las tres de muestra son notas reales
  del sitio actual, con sus fechas y fotos (las fotos se ven desde metrotec.com.ar).
- **Avisos**: un archivo por aviso en `src/content/avisos/`, con fechas desde/hasta. Se muestran en una banda
  arriba de todas las páginas solo entre esas fechas (lo controla el armado diario y un script chico en la página).
- **Panel**: `.pages.yml` configura Pages CMS (app.pagescms.org) para que Vicky edite solo Novedades y Avisos.
- **Publicación**: `.github/workflows/publicar.yml` arma el sitio en cada cambio y una vez por día. La subida
  al hosting por FTP está apagada hasta configurarla.

## Verlo en la PC

```
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
```

En Claude Code está en `.claude/launch.json` como `metrotec-astro-im2-i199`.

## Probar el panel como lo usaría Vicky

1. En GitHub, en la organización de Metrotec, crear un repositorio **privado** vacío (por ejemplo `metrotec-web`).
2. Subir esta carpeta (el `.gitignore` deja afuera `node_modules/` y `dist/`):
   ```
   git init
   git add .
   git commit -m "Prototipo Astro + Pages CMS"
   git branch -M main
   git remote add origin https://github.com/<organizacion>/metrotec-web.git
   git push -u origin main
   ```
3. Entrar a https://app.pagescms.org con la cuenta de GitHub e instalar su GitHub App **solo en ese repositorio**.
4. Abrir el proyecto > **Collaborators** > **Invite collaborator** > una dirección de mail de prueba.
5. En otra ventana (incógnito), abrir la invitación desde ese mail y entrar con esa dirección.
   Crear una novedad con foto y un aviso, y guardar.
6. En GitHub > **Actions** > "Publicar sitio" se ve el armado (1 a 2 minutos). El resultado se descarga en
   **Artifacts > sitio**, o con `git pull` + `npm run dev` se ve en la PC.

## Prueba con Vicky en Vercel (temporal)

Vercel en plan gratuito (Hobby) no publica commits de colaboradores en repositorios **privados**: para la prueba
el repositorio va **público** (no tiene nada secreto). Por eso `.pages.yml` usa `commit.identity: app` y los commits
del panel no llevan el mail de quien edita.

1. GitHub > `metrotec-web` > Settings > General > Danger Zone > Change visibility > Public.
2. vercel.com > iniciar sesión con GitHub usando la cuenta **dueña del repositorio** (Desarrollo-MetroTec).
3. Add New > Project > `metrotec-web` > Deploy (Vercel detecta Astro: `npm run build`, carpeta `dist`).
4. Cada cambio guardado en Pages CMS se publica solo en la dirección `*.vercel.app` en 1 o 2 minutos.

Al terminar la prueba: borrar el proyecto en Vercel y volver el repositorio a privado. Vercel Hobby es solo para
uso no comercial: el sitio real va al hosting actual.

## Publicar en el hosting (cuando haya accesos)

En el repositorio: Settings > Secrets and variables > Actions.

- Secretos: `FTP_SERVIDOR`, `FTP_USUARIO`, `FTP_CLAVE`, `FTP_CARPETA` (por ejemplo `public_html/`).
  Mejor un usuario FTP propio, limitado a esa carpeta.
- Variable: `PUBLICAR` = `si`.

La subida no borra archivos del servidor: una nota eliminada en el panel deja su página vieja hasta limpiarla a mano.

## Pendiente para el sitio real

- Diseño elegido entre las 14 propuestas y textos de Vicky.
- Formulario de contacto: un PHP chico en el hosting (SMTP + captcha, como en IM2-I160).
- Redirecciones de las URLs viejas (`/mantenimiento-de-activos.html` -> `/novedades/mantenimiento-de-activos/`).
- Optimizar las fotos que se suben (hoy se publican tal cual, hasta 3 MB).
- Sacar `noindex` y la franja "Prototipo" al pasar a producción.
