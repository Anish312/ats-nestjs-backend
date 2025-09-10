// grammar.service.ts
import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class GrammarService {
  private endpoint = 'https://api.languagetool.org/v2/check';

  async checkGrammar(text: string) {
    try {
      const res = await axios.post(
        this.endpoint,
        new URLSearchParams({
          text,
          language: 'en-US',
        }),
        { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
      );

      // Extract matches (issues)
      const issues = res.data.matches.map((match: any) => ({
        text: text.substring(match.offset, match.offset + match.length),
        message: match.message,
        suggestions: match.replacements.map((r: any) => r.value),
        offset: match.offset,
        length: match.length,
        context: match.context?.text || text,
      }));

      return {
        originalText: text,
        issues,
      };
    } catch (error) {
      console.error('Grammar API error:', error.message);
      return { error: 'Failed to check grammar' };
    }
  }

  async checkWords(words: string[]) {
    if (!words || words.length === 0) {
      return { error: 'Words array is required' };
    }

    const text = words.join(' '); // join array into a sentence
    return this.checkGrammar(text);
  }
}
