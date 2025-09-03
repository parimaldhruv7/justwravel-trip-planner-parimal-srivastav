import mongoose, { Document, Schema } from 'mongoose';
import { TripPlan } from '../types/trip';

export interface TripDocument extends TripPlan, Document {}

const TripSchema: Schema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    destination: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    days: {
      type: Number,
      required: true,
      min: 1,
      max: 365
    },
    budget: {
      type: Number,
      required: true,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

// Add indexes for better query performance
TripSchema.index({ destination: 1 });
TripSchema.index({ budget: 1 });
TripSchema.index({ createdAt: -1 });

export const Trip = mongoose.model<TripDocument>('Trip', TripSchema);