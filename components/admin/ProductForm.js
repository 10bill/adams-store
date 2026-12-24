"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CASE_STYLES } from "@/lib/constants";
import { slugify } from "@/lib/format";

const toText = (arr) => (arr || []).join("\n");
const splitLines = (s) => s.split("\n").map((l) => l.trim()).filter(Boolean);

// Une ligne "128 Go | 680000" devient { label: "128 Go", price: 680000 }
const parseStorages = (s) =>
  splitLines(s).map((l) => {
    const [label, price] = l.split("|").map((x) => x.trim());
    return { label, price: Number((price || "").replace(/\s/g, "")) };
  });

// Une ligne "Noir | #2f3033" devient { name: "Noir", hex: "#2f3033" }
const parseColors = (s) =>
  splitLines(s).map((l) => {
    const [name, hex, image] = l.split("|").map((x) => x.trim());
    return { name, hex, image };
  });

export default function ProductForm({ product }) {
  const router = useRouter();
  const editing = Boolean(product);
  const [type, setType] = useState(product?.type || "iphone");
  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const f = new FormData(e.currentTarget);
    const payload = {
      type,
      name,
      slug: slug || slugify(name),
      description: f.get("description"),
      colors: parseColors(f.get("colors")),
      images: splitLines(f.get("images")),
      specs: splitLines(f.get("specs")),
      featured: f.get("featured") === "on",
      active: f.get("active") === "on",
      inStock: f.get("inStock") === "on",
    };
    if (type === "iphone") {
      payload.storages = parseStorages(f.get("storages"));
      payload.serie = f.get("serie");
      payload.year = f.get("year") ? Number(f.get("year")) : undefined;
      payload.pro = f.get("pro") === "on";
    } else {
      payload.basePrice = Number(f.get("basePrice"));
      payload.style = f.get("style");
      payload.minModel = f.get("minModel");
    }

    const res = await fetch(editing ? `/api/products/${product._id}` : "/api/products", {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(data.error || "Enregistrement impossible.");
      setBusy(false);
      return;
    }
    router.push("/admin/produits");
    router.refresh();
  }

  async function onDelete() {
    if (!window.confirm(`Supprimer « ${product.name} » ? Cette action est définitive.`)) return;
    setBusy(true);
    const res = await fetch(`/api/products/${product._id}`, { method: "DELETE" });
    if (res.ok) {
      router.push("/admin/produits");
      router.refresh();
    } else {
      setError("Suppression impossible.");
      setBusy(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={onSubmit}>
      <div className="two">
        <div className="field">
          <label htmlFor="type">Type de produit</label>
          <select className="input" id="type" value={type} onChange={(e) => setType(e.target.value)} disabled={editing}>
            <option value="iphone">iPhone</option>
            <option value="case">Coque</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="name">Nom</label>
          <input
            className="input" id="name" required value={name} maxLength={120}
            onChange={(e) => {
              setName(e.target.value);
              if (!editing) setSlug(slugify(e.target.value));
            }}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="slug">Lien de la page (slug)</label>
        <input className="input" id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
        <span className="hint">Adresse du produit : /produit/{slug || "nom-du-produit"}. Servez-vous du même nom pour la photo.</span>
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea className="input" id="description" name="description" defaultValue={product?.description} maxLength={1000} style={{ fontFamily: "inherit" }} />
      </div>

      {type === "iphone" ? (
        <>
          <div className="field">
            <label htmlFor="storages">Stockages et prix (une ligne par stockage)</label>
            <textarea className="input" id="storages" name="storages" rows={4} required
              defaultValue={(product?.storages || []).map((s) => `${s.label} | ${s.price}`).join("\n")}
              placeholder={"128 Go | 680000\n256 Go | 760000"} />
            <span className="hint">Format : stockage | prix en FCFA</span>
          </div>
          <div className="two">
            <div className="field">
              <label htmlFor="serie">Série</label>
              <input className="input" id="serie" name="serie" defaultValue={product?.serie} placeholder="15" />
            </div>
            <div className="field">
              <label htmlFor="year">Année de sortie</label>
              <input className="input" id="year" name="year" type="number" defaultValue={product?.year} placeholder="2023" />
            </div>
          </div>
          <label className="check"><input type="checkbox" name="pro" defaultChecked={product?.pro} /> Modèle Pro (triple caméra, pour le dessin de remplacement)</label>
        </>
      ) : (
        <>
          <div className="two">
            <div className="field">
              <label htmlFor="basePrice">Prix (FCFA)</label>
              <input className="input" id="basePrice" name="basePrice" type="number" min="0" required defaultValue={product?.basePrice} />
            </div>
            <div className="field">
              <label htmlFor="style">Type de coque</label>
              <select className="input" id="style" name="style" defaultValue={product?.style || "silicone"}>
                {Object.entries(CASE_STYLES).map(([v, label]) => (
                  <option key={v} value={v}>{label}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="field">
            <label htmlFor="minModel">Premier iPhone compatible (facultatif)</label>
            <input className="input" id="minModel" name="minModel" defaultValue={product?.minModel} placeholder="iPhone 12" />
            <span className="hint">Laissez vide si la coque convient à tous les iPhone du catalogue. Écrivez le nom exact du modèle.</span>
          </div>
        </>
      )}

      <div className="field">
        <label htmlFor="colors">Couleurs (une ligne par couleur)</label>
        <textarea className="input" id="colors" name="colors" rows={4}
          defaultValue={(product?.colors || []).map((c) => `${c.name} | ${c.hex}${c.image ? " | " + c.image : ""}`).join("\n")}
          placeholder={"Noir | #2f3033\nBleu | #a9c2d6 | /images/products/iphone-15-bleu.jpg"} />
        <span className="hint">Format : nom | code couleur | photo (la photo est facultative : elle s'affiche quand le client choisit cette couleur).</span>
      </div>

      <div className="field">
        <label htmlFor="images">Photos (une ligne par photo)</label>
        <textarea className="input" id="images" name="images" rows={3} defaultValue={toText(product?.images)}
          placeholder="/images/products/iphone-15.jpg" />
        <span className="hint">Déposez vos fichiers dans le dossier public/images/products puis écrivez ici leur chemin. La première photo est la photo principale.</span>
      </div>

      <div className="field">
        <label htmlFor="specs">Caractéristiques (une par ligne)</label>
        <textarea className="input" id="specs" name="specs" rows={5} defaultValue={toText(product?.specs)} />
      </div>

      <div className="field">
        <label className="check"><input type="checkbox" name="active" defaultChecked={product ? product.active : true} /> Visible sur le site</label>
        <label className="check"><input type="checkbox" name="inStock" defaultChecked={product ? product.inStock : true} /> En stock</label>
        <label className="check"><input type="checkbox" name="featured" defaultChecked={product?.featured} /> Mettre à la une sur l'accueil</label>
      </div>

      {error && <p className="error" role="alert">{error}</p>}
      <div className="row">
        <button className="btn primary" type="submit" disabled={busy}>{busy ? "Enregistrement…" : editing ? "Enregistrer" : "Ajouter le produit"}</button>
        {editing && <button className="btn" type="button" onClick={onDelete} disabled={busy}>Supprimer</button>}
      </div>
    </form>
  );
}
