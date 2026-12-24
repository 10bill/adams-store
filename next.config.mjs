import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Indique à Next.js que la racine du projet est ce dossier (évite l'avertissement
  // sur un package-lock.json trouvé dans votre dossier utilisateur).
  turbopack: { root: path.dirname(fileURLToPath(import.meta.url)) },
};

export default nextConfig;
