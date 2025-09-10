import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class FlaskService {
  private flaskUrl = 'http://localhost:5000'; // Flask base URL

  async tokenize(text: string): Promise<string[]> {
    try {
      const response = await axios.post(`${this.flaskUrl}/tokenize`, { text });
      return response.data.tokens;
    } catch (error) {
      throw new HttpException('Error calling Flask service', 500);
    }
  }
}
