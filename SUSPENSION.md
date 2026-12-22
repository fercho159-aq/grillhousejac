# Suspensión del sitio por adeudo de pago

Registro de la suspensión del sitio de **Grill House Jac** y los pasos para reactivarlo.

- **Fecha:** 22 de diciembre de 2026
- **Motivo:** adeudo de pago pendiente.
- **Solicitado por:** Administración (Maw Soluciones).
- **Commit de suspensión:** `038c631` — _"Sitio: suspender por adeudo de pago (aviso en todas las rutas)"_

---

## Qué se hizo

Se modificó **`src/middleware.ts`** para que **todas las rutas** del sitio
(incluido el panel `/admin`) muestren una página de aviso de suspensión en
lugar del contenido normal.

Detalles del comportamiento:

- Responde con código **HTTP 503 (Service Unavailable)**.
- Incluye `<meta robots="noindex, nofollow">` y cabecera `cache-control: no-store`
  para que los buscadores **no indexen** el sitio mientras esté suspendido.
- La página usa los colores de la marca (brasa `#A63D24`, oro `#C9A15A`) y muestra:
  - Mensaje de adeudo de pago.
  - **Contacto del administrador:** WhatsApp y teléfono **55 4231 4150**
    (botón a `https://wa.me/525542314150` y `tel:+525542314150`).
  - Firma "Maw Soluciones · Administración".

El `matcher` del middleware cubre todas las rutas excepto los archivos
estáticos internos de Next (`_next/static`, `_next/image`, `favicon.ico`).

### Interruptor de reactivación

El middleware lee la variable de entorno **`SITE_SUSPENDED`**:

- Si **no existe** o tiene cualquier valor → el sitio está **SUSPENDIDO** (estado actual).
- Si vale exactamente **`false`** → el sitio funciona **normal**.

---

## Cómo reactivar el sitio (cuando se liquide el pago)

Hay dos formas. Basta con **una** de ellas.

### Opción A — Variable de entorno en Vercel (recomendada, no borra el código)

1. Entrar a Vercel → proyecto **grillhousejac** → **Settings → Environment Variables**.
2. Agregar (o editar) la variable:
   - **Name:** `SITE_SUSPENDED`
   - **Value:** `false`
   - Entornos: Production (y Preview si se desea).
3. Ir a **Deployments** y hacer **Redeploy** del último deploy
   (o esperar al siguiente push).

Para **volver a suspender** con este método: cambiar el valor a `true`
(o borrar la variable) y redesplegar.

### Opción B — Revertir el commit (deja el código como antes)

Desde la carpeta del repo:

```powershell
cd "D:\Alexis-aldazoro-web\maw-soluciones\grillhousejac"
git revert --no-edit 038c631
git push origin main
```

Esto genera un nuevo commit que deshace la suspensión y Vercel
redesplegará el sitio normal automáticamente.

---

## Cómo verificar el estado

- **Suspendido:** al abrir https://grillhousejac.com.mx (o
  https://grillhousejac.vercel.app) aparece el aviso y el servidor
  responde **503**.
- **Activo:** se ve el sitio normal (portada, menú, etc.) y responde **200**.

> Nota: el navegador puede cachear. Si al reactivar aún se ve el aviso,
> recargar con `Ctrl+F5` o abrir con un parámetro, p. ej.
> `https://grillhousejac.com.mx/?v=2`.
