import mongoose from 'mongoose';
const { Schema, Types } = mongoose;

const FileAssetSchema = new Schema({
  workspaceId: { type: Types.ObjectId, ref: 'Workspace', index: true },
  name: String,
  key: String, // disk path or S3 key
  size: Number,
  mime: String,
  versions: [{
    version: Number,
    key: String,
    authorId: { type: Types.ObjectId, ref: 'User' },
    createdAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model('FileAsset', FileAssetSchema);
