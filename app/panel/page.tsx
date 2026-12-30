import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const ADMIN_EMAIL = "jonasdangelo1@gmail.com";

export default async function PrivatePanelPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await currentUser();
  const isAllowed = user?.emailAddresses.some(
    (email) => email.emailAddress.toLowerCase() === ADMIN_EMAIL,
  );
  if (!isAllowed) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, fontFamily: "system-ui", background: "#fbf9f6", color: "#28263a" }}>
        <section style={{ maxWidth: 480, textAlign: "center", background: "white", padding: 32, borderRadius: 20 }}>
          <h1>Acceso no autorizado</h1>
          <p>Esta cuenta de Google no tiene permiso para entrar al panel de New Project Toto.</p>
          <a href="/sign-in">Volver al inicio de sesión</a>
        </section>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", padding: "48px 24px", fontFamily: "system-ui", background: "#fbf9f6", color: "#28263a" }}>
      <section style={{ maxWidth: 900, margin: "0 auto" }}>
        <p style={{ letterSpacing: ".12em", fontWeight: 800, color: "#8275d8" }}>NEW PROJECT TOTO</p>
        <h1>Panel privado</h1>
        <p>Sesión iniciada como {ADMIN_EMAIL}.</p>
        <div style={{ padding: 24, borderRadius: 18, background: "white", border: "1px solid #eeebf0" }}>
          <h2>Panel de administración</h2>
          <p>El acceso ya está restringido a tu cuenta. El generador de invitaciones y el guardado de pedidos son la siguiente etapa de construcción.</p>
          <a href="/catalogo.html">Ver catálogo público</a>
        </div>
      </section>
    </main>
  );
}
