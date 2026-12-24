import mongoose from "mongoose";

const { Schema } = mongoose;

// Un produit est soit un iPhone ("iphone"), soit une coque ("case").
const ProductSchema = new Schema(
  {
    type: { type: String, enum: ["iphone", "case"], required: true, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, default: "" },

    // iPhone
    serie: String, // "16", "15", ...
    year: Number,
    pro: { type: Boolean, default: false },
    storages: [{ label: String, price: Number, _id: false }], // ex. { label: "128 Go", price: 680000 }

    // Coque
    style: String, // silicone, clear, magsafe, rugged, wallet, ring
    minModel: String, // premier iPhone compatible (ex. "iPhone 12" pour MagSafe)

    // Prix de base : prix fixe d'une coque, ou prix le plus bas d'un iPhone
    basePrice: { type: Number, required: true, min: 0 },

    colors: [{ name: String, hex: String, image: String, _id: false }], // image : photo de cette couleur (facultatif)
    images: [String], // chemins dans /public, ex. "/images/products/iphone-15.jpg"
    specs: [String],

    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
