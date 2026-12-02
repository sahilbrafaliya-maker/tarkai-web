import mongoose, { Schema, Document } from 'mongoose';

export type EnquirySource =
  | 'contact_page'
  | 'home_contact'
  | 'program_enroll'
  | 'program_brochure'
  | 'faq_question';

export interface IEnquiryLead extends Document {
  eventId: string;
  source: EnquirySource;
  name?: string;
  email?: string;
  phone?: string;
  program?: string;
  message?: string;
  capiStatus: 'pending' | 'sent' | 'failed' | 'skipped_unconfigured' | 'skipped_consent';
  emailStatus: 'pending' | 'sent' | 'failed';
  createdAt: Date;
  updatedAt: Date;
}

const EnquiryLeadSchema = new Schema<IEnquiryLead>(
  {
    eventId: { type: String, required: true, unique: true },
    source: {
      type: String,
      required: true,
      enum: ['contact_page', 'home_contact', 'program_enroll', 'program_brochure', 'faq_question'],
    },
    name: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    program: { type: String, trim: true },
    message: { type: String, trim: true },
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

export default mongoose.models.EnquiryLead ||
  mongoose.model<IEnquiryLead>('EnquiryLead', EnquiryLeadSchema);
