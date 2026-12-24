"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const password = new FormData(e.currentTarget).get("password");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin/produits");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Connexion impossible.");
      setBusy(false);
    }
  }

  return (
    <form className="panel login-box" onSubmit={onSubmit}>
      <h1 className="h-md">Espace admin</h1>
      <div className="field">
        <label htmlFor="password">Mot de passe</label>
        <input className="input" id="password" name="password" type="password" required autoComplete="current-password" />
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <button className="btn primary" type="submit" disabled={busy}>{busy ? "Connexion…" : "Se connecter"}</button>
    </form>
  );
}
