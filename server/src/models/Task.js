import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const TaskSchema = new Schema({
  boardId: { type: Types.ObjectId, ref: 'Board', index: true },
  columnId: { type: Types.ObjectId, ref: 'Column', index: true },
  title: String,
  description: String,
  assignees: [{ type: Types.ObjectId, ref: 'User' }],
  labels: [{ name: String, color: String }],
  dueDate: Date,
  comments: [{
    authorId: { type: Types.ObjectId, ref: 'User' },
    text: String,
    createdAt: { type: Date, default: Date.now }
  }],
  activity: [{
    type: String,
    meta: Schema.Types.Mixed,
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model('Task', TaskSchema);
