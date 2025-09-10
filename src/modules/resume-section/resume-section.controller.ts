import { Controller, Post, Body } from '@nestjs/common';
import { ResumeSectionService } from './resume-section.service';

@Controller()
export class ResumeSectionController {
  constructor(private readonly resumeService: ResumeSectionService) {}

  @Post('check-sections')
  checkResumeSections(@Body('text') text: string) {
    // ✅ Use analyzeResume to get a structured result including score
    return this.resumeService.analyzeResume(text);
  }
}
