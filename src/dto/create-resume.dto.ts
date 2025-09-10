import { IsString } from 'class-validator';

export class CreateResumeDto {
  @IsString()
  jobDescription: string;


  @IsString()
  extractedText: string;  // ✅ matches entity & service
}
