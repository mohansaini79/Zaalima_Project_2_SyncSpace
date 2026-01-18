import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const TeamSchema = new Schema({
  name: { type: String, required: true },
  ownerId: { type: Types.ObjectId, ref: 'User', index: true },
  members: [{ userId: { type: Types.ObjectId, ref: 'User' }, role: { type: String, enum: ['admin','member'], default: 'member' } }]
}, { timestamps: true });

export default mongoose.model('Team', TeamSchema);
