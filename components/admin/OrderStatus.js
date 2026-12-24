"use client";

import { useState } from "react";
import { ORDER_STATUSES } from "@/lib/constants";

export default function OrderStatus({ id, initial }) {
  const [status, setStatus] = useState(initial);
  const [msg, setMsg] = useState("");

  async function change(e) {
    const next = e.target.value;
    const prev = status;
    setStatus(next);
    setMsg("");
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    if (res.ok) setMsg("Enregistré");
    else {
      setStatus(prev);
      setMsg("Échec");
    }
  }

  return (
    <div className="field">
      <select className="input" value={status} onChange={change} aria-label="Statut de la commande">
        {Object.entries(ORDER_STATUSES).map(([v, label]) => (
          <option key={v} value={v}>{label}</option>
        ))}
      </select>
      <span className="note" role="status">{msg}</span>
    </div>
  );
}
