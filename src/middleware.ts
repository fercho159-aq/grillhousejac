import { NextResponse, type NextRequest } from "next/server";

// ---------------------------------------------------------------------------
// Sitio suspendido por adeudo de pago.
//
// Por defecto el sitio queda SUSPENDIDO: todas las rutas muestran el aviso.
// Para reactivarlo, definir la variable de entorno SITE_SUSPENDED = "false"
// en Vercel y volver a desplegar (o revertir este commit).
// ---------------------------------------------------------------------------

const SUSPENDED = process.env.SITE_SUSPENDED !== "false";

const WHATSAPP = "525542314150"; // 55 4231 4150
const TEL_DISPLAY = "55 4231 4150";

function suspensionPage(): string {
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Sitio temporalmente no disponible — Grill House Jac</title>
<style>
  :root { --brasa:#A63D24; --oro:#C9A15A; --arena:#BFB3A3; }
  * { box-sizing:border-box; margin:0; padding:0; }
  html,body { height:100%; }
  body {
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background: radial-gradient(circle at 50% 20%, #2a1a14 0%, #140d0a 60%, #0b0706 100%);
    color:#f3ede4; display:flex; align-items:center; justify-content:center;
    min-height:100vh; padding:24px; text-align:center;
  }
  .card {
    max-width:560px; width:100%; background:rgba(20,13,10,0.7);
    border:1px solid rgba(201,161,90,0.3); border-radius:20px;
    padding:48px 32px; backdrop-filter:blur(6px);
    box-shadow:0 20px 60px rgba(0,0,0,0.5);
  }
  .brand { font-size:14px; letter-spacing:4px; text-transform:uppercase;
    color:var(--oro); margin-bottom:8px; font-weight:600; }
  h1 { font-size:26px; line-height:1.25; margin-bottom:16px; color:#fff; }
  p { font-size:16px; line-height:1.6; color:var(--arena); margin-bottom:14px; }
  .divider { height:1px; background:rgba(201,161,90,0.25); margin:28px 0; }
  .contact-label { font-size:12px; letter-spacing:2px; text-transform:uppercase;
    color:var(--oro); margin-bottom:14px; }
  .btn {
    display:inline-block; background:var(--brasa); color:#fff; text-decoration:none;
    font-weight:600; font-size:16px; padding:14px 28px; border-radius:999px;
    transition:transform .15s ease, background .15s ease;
  }
  .btn:hover { background:#c04a2c; transform:translateY(-1px); }
  .tel { display:block; margin-top:14px; color:#f3ede4; font-size:15px; }
  .tel a { color:#fff; text-decoration:none; border-bottom:1px solid var(--oro); }
  .admin { margin-top:6px; font-size:13px; color:var(--arena); }
</style>
</head>
<body>
  <div class="card">
    <div class="brand">Grill House Jac</div>
    <h1>Este sitio no está disponible temporalmente</h1>
    <p>El sitio se encuentra suspendido por un adeudo de pago pendiente.</p>
    <p>Para reactivarlo, por favor comunícate con el administrador.</p>
    <div class="divider"></div>
    <div class="contact-label">Contacto del administrador</div>
    <a class="btn" href="https://wa.me/${WHATSAPP}">Escribir por WhatsApp</a>
    <span class="tel">o llámanos al <a href="tel:+${WHATSAPP}">${TEL_DISPLAY}</a></span>
    <div class="admin">Maw Soluciones · Administración</div>
  </div>
</body>
</html>`;
}

export function middleware(_request: NextRequest) {
  if (!SUSPENDED) return NextResponse.next();

  return new NextResponse(suspensionPage(), {
    status: 503,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store",
      "retry-after": "3600",
    },
  });
}

export const config = {
  // Todas las rutas excepto los archivos estáticos internos de Next.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
