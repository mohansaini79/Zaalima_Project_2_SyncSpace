import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const ColumnSchema = new Schema({
  boardId: { type: Types.ObjectId, ref: 'Board', index: true },
  name: String,
  order: Number,
  tasks: [{ type: Types.ObjectId, ref: 'Task' }]
}, { timestamps: true });

export default mongoose.model('Column', ColumnSchema);
