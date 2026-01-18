import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const MessageSchema = new Schema({
  workspaceId: { type: Types.ObjectId, ref: 'Workspace', index: true },
  channelId: { type: String, index: true },
  authorId: { type: Types.ObjectId, ref: 'User' },
  text: String,
  mentions: [{ type: Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export default mongoose.model('Message', MessageSchema);
