import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ResumeDocument = Resume & Document;

@Schema({ timestamps: true })
export class Resume {

@Prop({ type: String }) // Base64 encoded file
pdfData: string;

  @Prop({ required: true })
  filename: string;

  @Prop({ required: true })
  mimetype: string;

  @Prop({ required: true })
  jobDescription: string;

  @Prop({ required: true })
  extractedText: string;

  @Prop({ default: 0 })
  score: number;

  @Prop({ default: 0 })
  percentage_score: number;

  @Prop({ default: 0 })
  hybrid_score: number;

  @Prop({ default: 0 })
  similarity: number;

  @Prop({ type: [String], default: [] })
  missingKeywords: string[];

  @Prop({ type: [String], default: [] })
  importantKeywords: string[];

  @Prop({ type: Object, default: {} })
  jobDescriptionTokens: Record<string, any>;

  @Prop({ type: Object, default: {} })
  resumeTokens: Record<string, any>;

  @Prop({ type: Object, default: {} })
  synonyms: Record<string, any>;

  @Prop({ type: Object, default: [] })
  hard_matches: any[];

  @Prop({ type: Object, default: [] })
  soft_matches: any[];

  @Prop({ type: Object, default: {} })
  matches: Record<string, any>;

  @Prop({ type: Object, default: {} })
  weight: Record<string, any>;

  @Prop({ type: Object, default: {} })
  missing_resume_terms: Record<string, any>;

  @Prop({ type: Object, default:0 })
  score_sum: number;
}

export const ResumeSchema = SchemaFactory.createForClass(Resume);
