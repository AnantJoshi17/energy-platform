import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBid extends Document {
  auctionId: mongoose.Types.ObjectId;
  userId: string;
  amount: number;
  createdAt: Date;
}

const BidSchema: Schema = new Schema({
  auctionId: { type: Schema.Types.ObjectId, ref: 'Auction', required: true },
  userId: { type: String, required: true },
  amount: { type: Number, required: true },
}, { timestamps: true });

const Bid: Model<IBid> = mongoose.models.Bid || mongoose.model<IBid>('Bid', BidSchema);
export default Bid;