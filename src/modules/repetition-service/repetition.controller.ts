import { Body, Controller, Post } from '@nestjs/common';
import { RepetitionService } from './repetition.service';

@Controller('repetition')
export class RepetitionController {
  constructor(private readonly repetitionService: RepetitionService) {}

  @Post('check')
  checkRepetition(@Body('text') text: string) {
    return this.repetitionService.checkRepetition(text);
  }
}
