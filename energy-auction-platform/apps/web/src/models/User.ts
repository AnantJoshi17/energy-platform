import mongoose from 'mongoose';

interface IUser {
  _id: mongoose.Types.ObjectId;
  email: string;
  name: string;
  role: "PENDING" | "PRODUCER" | "CONSUMER";
  password?: string;
  energyCapacity: number;
  walletBalance: number;
  imageUrl?: string;
}

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["PENDING", "PRODUCER", "CONSUMER"], default: "PENDING" },
    password: { type: String },
    energyCapacity: { type: Number, default: 0 },
    walletBalance: { type: Number, default: 0 },
    imageUrl: { type: String},
});

const User = mongoose.models.User || mongoose.model<IUser>('User', userSchema);

export default User;
