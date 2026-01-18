import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const NotificationSchema = new Schema({
  userId: { type: Types.ObjectId, ref: 'User', index: true },
  type: { type: String },
  payload: Schema.Types.Mixed,
  read: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Notification', NotificationSchema);
