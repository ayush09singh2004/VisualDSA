import mongoose, { Document, Schema, Types } from 'mongoose';

export type ModuleType =
  | 'sorting'
  | 'linked-list'
  | 'stack'
  | 'queue'
  | 'binary-tree'
  | 'bst'
  | 'heap'
  | 'graph'
  | 'path-finding';

/** @deprecated use ModuleType — kept for compatibility aliases */
export type AlgorithmType = ModuleType;

export interface ISavedVisualization extends Document {
  userId: Types.ObjectId;
  title: string;
  description: string;
  module: ModuleType;
  algorithm: string;
  state: Record<string, unknown>;
  thumbnail: string;
  createdAt: Date;
  updatedAt: Date;
}

const MODULE_ENUM: ModuleType[] = [
  'sorting',
  'linked-list',
  'stack',
  'queue',
  'binary-tree',
  'bst',
  'heap',
  'graph',
  'path-finding',
];

const savedVisualizationSchema = new Schema<ISavedVisualization>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
      default: 'Untitled Visualization',
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
    module: {
      type: String,
      required: [true, 'Module is required'],
      enum: MODULE_ENUM,
      index: true,
    },
    algorithm: {
      type: String,
      trim: true,
      default: '',
      maxlength: [100, 'Algorithm name cannot exceed 100 characters'],
    },
    state: {
      type: Schema.Types.Mixed,
      required: [true, 'State is required'],
      default: {},
    },
    thumbnail: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

savedVisualizationSchema.index({ userId: 1, createdAt: -1 });
savedVisualizationSchema.index({ userId: 1, module: 1 });

export const SavedVisualization = mongoose.model<ISavedVisualization>(
  'SavedVisualization',
  savedVisualizationSchema
);
