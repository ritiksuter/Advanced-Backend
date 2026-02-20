import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: String,
    productId: String,
    quantity: Number,
    status: String
  },
  { timestamps: true }
);

const Order = mongoose.model("Order", orderSchema);

export async function createOrder(orderData) {
  return Order.create(orderData);
}
