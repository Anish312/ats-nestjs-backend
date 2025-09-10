import { Module } from '@nestjs/common';
import { ResumeSectionService } from './resume-section.service';
import { ResumeSectionController } from "./resume-section.controller";

@Module({
  providers: [ResumeSectionService],
  controllers: [ResumeSectionController],
  exports: [ResumeSectionService], // export if other modules need it
})
export class ResumeSectionModule {}
