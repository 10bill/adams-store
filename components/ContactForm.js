"use client";

import { useRef, useState } from "react";
import { STORE } from "@/lib/constants";

// Prépare un message WhatsApp. Si aucun numéro n'est configuré, le client peut copier le message.
export default function ContactForm() {
  const [msg, setMsg] = useState("");
  const [note, setNote] = useState("");
  const box = useRef(null);

  function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setMsg(`Bonjour ${STORE.name}, c'est ${f.get("name")}.\n${f.get("message")}`);
    setNote("");
  }

  function copy() {
    const fallback = () => {
      box.current?.focus();
      box.current?.select();
      setNote("Texte sélectionné. Copiez-le avec le menu de votre téléphone.");
    };
    try {
      navigator.clipboard.writeText(msg).then(() => setNote("Message copié."), fallback);
    } catch {
      fallback();
    }
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      <h2 className="h-md">Envoyer un message</h2>
      <div className="field">
        <label htmlFor="c-name">Votre nom</label>
        <input className="input" id="c-name" name="name" required autoComplete="name" maxLength={80} />
      </div>
      <div className="field">
        <label htmlFor="c-msg">Votre message</label>
        <textarea className="input" id="c-msg" name="message" required maxLength={600} placeholder="Par exemple : l'iPhone 15 128 Go bleu est-il disponible ?" />
      </div>
      <button className="btn primary" type="submit">Préparer mon message</button>

      {msg && (
        <div className="result">
          <p><b>Votre message est prêt.</b> {STORE.whatsapp ? "Ouvrez WhatsApp pour l'envoyer." : "Copiez-le puis envoyez-le-nous sur WhatsApp."}</p>
          <textarea ref={box} readOnly rows={5} value={msg} aria-label="Message à envoyer" />
          <div className="row">
            {STORE.whatsapp && (
              <a className="btn primary" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`}>
                Ouvrir WhatsApp
              </a>
            )}
            <button type="button" className="btn" onClick={copy}>Copier le message</button>
          </div>
          <p className="note" role="status">{note}</p>
        </div>
      )}
    </form>
  );
}
