// grammar.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { GrammarService } from './grammar.service';

@Controller('grammar')
export class GrammarController {
  constructor(private readonly grammarService: GrammarService) {}

  @Post('check')
  async check(@Body('words') words: string[]) {
    if (!words || !Array.isArray(words) || words.length === 0) {
      return { error: 'Words array is required' };
    }

    // Join array into sentence for grammar API
    const text = words.join(' ');

    return this.grammarService.checkGrammar(text);
  }
}
