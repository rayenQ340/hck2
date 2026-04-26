import mongoose from 'mongoose';

export const WASTE_TYPES = [
  'sharps',
  'infectious',
  'pathological',
  'pharmaceutical',
  'chemical',
  'radioactive',
  'general',
];

export const WASTE_STATUS = ['pending', 'accepted', 'collected', 'rejected'];

const wasteSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    source: { type: String, enum: ['user', 'clinique'], required: true, index: true },
    type: { type: String, enum: WASTE_TYPES, required: true },
    description: { type: String, trim: true, maxlength: 1000 },
    pickupAddress: { type: String, required: true, trim: true },
    imageUrl: { type: String },
    quantity: { type: Number, min: 0 },
    unit: { type: String, enum: ['kg', 'L', 'units'] },
    pickupDate: { type: Date },
    status: { type: String, enum: WASTE_STATUS, default: 'pending' },
    handledBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

export default mongoose.model('WasteDeclaration', wasteSchema);
