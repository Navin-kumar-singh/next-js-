import mongoose, { Schema } from "mongoose";
import { z } from "zod";

/* ---------- VALIDATION ---------- */
export const userValidation = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

/* ---------- SCHEMA ---------- */
const UserSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

/* ---------- MODEL ---------- */
export const User =
  mongoose.models.User || mongoose.model("User", UserSchema);
