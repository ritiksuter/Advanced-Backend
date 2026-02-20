import mongoose from "mongoose";

const inventorySchema = new mongoose.Schema({
  productId: String,
  availableQty: Number
});

const Inventory = mongoose.model("Inventory", inventorySchema);

export async function getInventoryByProductId(productId) {
  return Inventory.findOne({ productId }).lean();
}

export async function reduceInventory(productId, qty) {
  return Inventory.findOneAndUpdate(
    { productId, availableQty: { $gte: qty } },
    { $inc: { availableQty: -qty } },
    { new: true }
  );
}