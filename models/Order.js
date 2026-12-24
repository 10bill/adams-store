import mongoose from "mongoose";

const { Schema } = mongoose;

const OrderSchema = new Schema(
  {
    number: { type: String, required: true, unique: true },
    items: [
      {
        productId: Schema.Types.ObjectId,
        name: String,
        kind: String, // "iphone" ou "case"
        detail: String, // ex. "128 Go, Bleu" ou "Pour iPhone 15, Noir"
        unitPrice: Number,
        qty: Number,
        _id: false,
      },
    ],
    total: { type: Number, required: true },
    customer: {
      name: String,
      phone: String,
      city: String,
      area: String,
      note: String,
    },
    payment: String,
    status: {
      type: String,
      enum: ["nouvelle", "confirmee", "livree", "annulee"],
      default: "nouvelle",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
