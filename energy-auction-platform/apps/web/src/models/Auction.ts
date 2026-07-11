import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAuction extends Document {
  title: string;
  basePrice: number;
  status: 'SCHEDULED' | 'OPEN' | 'CLOSED';
  sellerId: string;
  winnerId: string | null;
  finalPrice: number | null;
  startTime: Date;
  endTime: Date;
}

const AuctionSchema: Schema = new Schema({
  title: { type: String, required: true },
  basePrice: { type: Number, required: true },
  status: { type: String, enum: ['SCHEDULED', 'OPEN', 'CLOSED'], default: 'SCHEDULED' },
  sellerId: { type: String, required: true },
  winnerId: { type: String, default: null },
  finalPrice: { type: Number, default: null },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true }
}, { timestamps: true });

const Auction: Model<IAuction> = mongoose.models.Auction || mongoose.model<IAuction>('Auction', AuctionSchema);
export default Auction;