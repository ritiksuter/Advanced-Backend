import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const User = mongoose.model("User", userSchema);

export async function findUserById(userId) {
  return User.findById(userId).lean();
}
