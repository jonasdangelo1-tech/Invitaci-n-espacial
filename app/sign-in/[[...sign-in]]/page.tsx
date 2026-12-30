import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: 24, background: "#fbf9f6" }}>
      <div style={{ textAlign: "center" }}>
        <p style={{ fontWeight: 800, letterSpacing: ".08em" }}>NEW PROJECT TOTO</p>
        <h1 style={{ fontSize: "1.5rem", marginBottom: 20 }}>Acceso al panel privado</h1>
        <SignIn routing="hash" forceRedirectUrl="/panel" />
      </div>
    </main>
  );
}
