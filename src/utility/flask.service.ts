import { Injectable, HttpException } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class FlaskService {
  private flaskUrl = 'https://ats-flask-backend-1.onrender.com'; // Flask base URL

  async tokenize(text: string): Promise<string[]> {
    try {
      const response = await axios.post(`${this.flaskUrl}/tokenize`, { text });
      return response.data.tokens;
    } catch (error) {
      throw new HttpException('Error calling Flask service', 500);
    }
  }
}
