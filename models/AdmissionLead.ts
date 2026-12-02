import mongoose, { Schema, Document } from 'mongoose';

export interface IAdmissionLead extends Document {
  applicationId: string;
  eventId?: string;
  fullName: string;
  mobile: string;
  email: string;
  currentStatus: string;
  courseInterested: string;
  demoSession: string;
  submissionTime: string;
  capiStatus?: 'pending' | 'sent' | 'failed' | 'skipped_unconfigured' | 'skipped_consent';
  emailStatus?: 'pending' | 'sent' | 'failed';
  createdAt: Date;
}

const AdmissionLeadSchema = new Schema<IAdmissionLead>(
  {
    applicationId: { type: String, required: true, unique: true },
    eventId: { type: String, unique: true, sparse: true },
    fullName: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    currentStatus: { type: String, required: true },
    courseInterested: { type: String, required: true },
    demoSession: { type: String, required: true },
    submissionTime: { type: String, required: true },
    capiStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed', 'skipped_unconfigured', 'skipped_consent'],
      default: 'pending',
    },
    emailStatus: {
      type: String,
      enum: ['pending', 'sent', 'failed'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

export default mongoose.models.AdmissionLead ||
  mongoose.model<IAdmissionLead>('AdmissionLead', AdmissionLeadSchema);
