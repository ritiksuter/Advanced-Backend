import {
  getInventoryByProductId,
  reduceInventory,
} from "../repository/inventory.repository.js";

export async function checkStock(productId, quantity) {
  const inventory = await getInventoryByProductId(productId);

  if (!inventory || inventory.availableQty < quantity) {
    throw new Error("Insufficient stock");
  }
  return inventory;
}

export async function reserveStock(productId, quantity) {
  const updatedInventory = await reduceInventory(productId, quantity);

  if (!updatedInventory) {
    throw new Error("Stock reservation failed");
  }

  return updatedInventory;
}