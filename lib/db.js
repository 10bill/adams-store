import mongoose from "mongoose";

// La connexion est gardée en mémoire pour ne pas en ouvrir une nouvelle à chaque requête.
const cache = globalThis._mongooseCache || (globalThis._mongooseCache = { conn: null, promise: null });

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      "MONGODB_URI est manquant. Copiez .env.example en .env.local et renseignez l'adresse de votre base MongoDB."
    );
  }
  if (cache.conn) return cache.conn;
  if (!cache.promise) {
    cache.promise = mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 8000 });
  }
  try {
    cache.conn = await cache.promise;
  } catch (e) {
    cache.promise = null;
    throw e;
  }
  return cache.conn;
}
