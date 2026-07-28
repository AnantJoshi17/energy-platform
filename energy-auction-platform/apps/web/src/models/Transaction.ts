import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITransaction extends Document {
  tradeId: string;
  executionPrice: number;
  totalUnits: number;
  status: 'Filled' | 'Matched';
  date: Date;
}

const TransactionSchema: Schema = new Schema({
  tradeId: { type: String, required: true },
  executionPrice: { type: Number, required: true },
  totalUnits: { type: Number, required: true },
  status: { type: String, enum: ['Filled', 'Matched'], required: true },
  date: { type: Date, default: Date.now }
}, { timestamps: true });

const Transaction: Model<ITransaction> = mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);
export default Transaction;
