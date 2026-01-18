import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const DocSchema = new Schema({
  workspaceId: { type: Types.ObjectId, ref: 'Workspace', index: true },
  title: String,
  content: Schema.Types.Mixed, // snapshot or CRDT JSON
  versions: [{
    snapshot: Schema.Types.Mixed,
    authorId: { type: Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }],
  lastEditedBy: { type: Types.ObjectId, ref: 'User' }
}, { timestamps: true });

export default mongoose.model('Doc', DocSchema);
