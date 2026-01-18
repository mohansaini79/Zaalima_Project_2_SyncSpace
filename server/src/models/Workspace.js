import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const WorkspaceSchema = new Schema({
  teamId: { type: Types.ObjectId, ref: 'Team', index: true },
  name: { type: String, required: true },
  members: [{ type: Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

export default mongoose.model('Workspace', WorkspaceSchema);
