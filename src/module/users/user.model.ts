import { Schema, model } from "mongoose"

export interface User {
  email: string
  password: string
}

const UserSchema = new Schema<User>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
)

export const UserModel = model<User>("User", UserSchema)