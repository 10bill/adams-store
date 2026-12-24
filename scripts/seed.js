// Remplit MongoDB avec le catalogue de data/catalog.js
//   npm run seed             ajoute les produits qui n'existent pas encore
//   npm run seed -- --reset  efface tous les produits puis les recrée
import mongoose from "mongoose";
import Product from "../models/Product.js";
import { catalog } from "../data/catalog.js";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI manquant. Créez le fichier .env.local (voir .env.example).");
  process.exit(1);
}

const reset = process.argv.includes("--reset");

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  if (reset) {
    const { deletedCount } = await Product.deleteMany({});
    console.log(`${deletedCount} produit(s) supprimé(s).`);
  }
  let created = 0;
  for (const p of catalog) {
    const res = await Product.updateOne({ slug: p.slug }, { $setOnInsert: p }, { upsert: true });
    if (res.upsertedCount) created++;
  }
  const total = await Product.countDocuments();
  console.log(`${created} produit(s) ajouté(s). ${total} produit(s) en base.`);
} catch (e) {
  console.error("Échec du seed :", e.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
