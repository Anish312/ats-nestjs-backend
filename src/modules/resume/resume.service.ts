import { Injectable, BadRequestException, HttpStatus, HttpException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Resume, ResumeDocument } from '../../entity/resume.entity';
import pdfParse from 'pdf-parse';
import * as mammoth from 'mammoth';
import axios from 'axios';

interface AtsResponse {
  weighted_score?: number;
  percentage_score?: number;
  hybrid_score?: number;
  similarity?: number;
  job_description?: { tokens?: string[] };
  resume?: { tokens?: string[] };
  hard_matches?: Array<{ jd_term: string }>;
  soft_matches?: any[];
  matches?: Record<string, any>;
  synonyms?: Record<string, any>;
  weight?: Record<string, any>;
  missing_resume_terms?: string[];
  score_sum: number;
}

@Injectable()
export class ResumeService {
  constructor(
    @InjectModel(Resume.name) private resumeModel: Model<ResumeDocument>,
  ) {}

  private smartLowercase(text: string): string {
    return text.toLowerCase();
  }


  async extractAndSave(
  file: Express.Multer.File,
  jobDescription: string,
): Promise<Resume> {
  if (!file) {
    throw new BadRequestException('No file uploaded');
  }

  let extractedText = '';

  if (file.mimetype === 'application/pdf') {
    const pdfData = await pdfParse(file.buffer);
    extractedText = pdfData.text.replace(/[^\x00-\x7F]/g, '');
  } else if (
    file.mimetype ===
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ) {
    const result = await mammoth.extractRawText({ buffer: file.buffer });
    extractedText = result.value;
  } else {
    throw new BadRequestException('Only PDF and DOCX are supported');
  }

  // Normalize text
  jobDescription = this.smartLowercase(jobDescription);
  extractedText = this.smartLowercase(extractedText);

  const payload = { jobDescription, resume: extractedText };

  try {
    // Call ATS microservice
    const { data } = await axios.post<AtsResponse>(
      // 'https://ats-flask-backend-2.onrender.com/result',
            'https://ats-flask-backend-2.onrender.com/result',

      payload,
    );
    // Convert file buffer -> Base64
    const base64File = file.buffer.toString('base64');

    const newResume = new this.resumeModel({
      filename: file.originalname,
      mimetype: file.mimetype,
      pdfData: base64File, // ✅ Store file content
      jobDescription,
      extractedText,

      // Scores
      score: data.weighted_score ?? 0,
      percentage_score: data.percentage_score ?? 0,
      hybrid_score: data.hybrid_score ?? 0,
      similarity: data.similarity ?? 0,
      missingKeywords: data.missing_resume_terms ?? [],

      importantKeywords: Array.from(
        new Set(data.hard_matches?.map((m) => m.jd_term) ?? []),
      ),
      jobDescriptionTokens: data.job_description?.tokens ?? {},
      resumeTokens: data.resume?.tokens ?? {},
      synonyms: data.synonyms ?? {},
      hard_matches: data.hard_matches ?? [],
      soft_matches: data.soft_matches ?? [],
      matches: data.matches ?? {},
      weight: data.weight ?? {},
      score_sum: data.score_sum ?? 0,
    });

    return newResume.save();
  } catch (error: any) {
    throw new HttpException(
      `Scoring service error: ${error.message || error}`,
      HttpStatus.SERVICE_UNAVAILABLE,
    );
  }
}


  async findAll(): Promise<Resume[]> {
    return this.resumeModel.find().exec();
  }

  async findOne(id: string): Promise<Resume | null> {
    return this.resumeModel.findById(id).exec();
  }
}
