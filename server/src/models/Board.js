import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const BoardSchema = new Schema({
  workspaceId: { type: Types.ObjectId, ref: 'Workspace', index: true },
  name: { type: String, required: true },
  columns: [{ type: Types.ObjectId, ref: 'Column' }],
  order: [{ type: Types.ObjectId, ref: 'Column' }]
}, { timestamps: true });

export default mongoose.model('Board', BoardSchema);
