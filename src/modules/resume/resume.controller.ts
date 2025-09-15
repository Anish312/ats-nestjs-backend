import {
  Controller,
  Post,
  Get,
  Param,
  UploadedFile,
  UseInterceptors,
  Body,
} from '@nestjs/common';
import { ResumeService } from './resume.service';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('resume')
export class ResumeController {
  constructor(private readonly resumeService: ResumeService) {}

  @Post()
  @UseInterceptors(FileInterceptor('resume'))
  async uploadResume(
    @UploadedFile() file: Express.Multer.File,
    @Body('jobDescription') jobDescription: string
  ) {
    return this.resumeService.extractAndSave(file, jobDescription);
  }
  @Get()
  async findAll() {
    return this.resumeService.findAll();
  }
  @Get('ping')
  async ping() {
    return { message: 'OK' };
  }


  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.resumeService.findOne(id);
  }
}
