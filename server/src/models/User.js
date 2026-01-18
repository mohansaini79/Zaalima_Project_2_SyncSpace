import mongoose from 'mongoose';
const { Schema } = mongoose;

const UserSchema = new Schema({
  email: { type: String, unique: true, index: true },
  name: String,
  passwordHash: String,
  avatar: String,
  teams: [{ teamId: { type: Schema.Types.ObjectId, ref: 'Team' }, role: { type: String, enum: ['admin','member'], default: 'member' } }],
  notificationsUnread: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('User', UserSchema);
