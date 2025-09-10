import { Controller, Post, Body } from '@nestjs/common';
import { ContactInfoService } from './contact-info.service';

@Controller('contact-info')
export class ContactInfoController {
  constructor(private readonly contactInfoService: ContactInfoService) {}

  @Post('')
  checkContact(@Body('text') text: string) {
    return this.contactInfoService.checkContactInfo(text);
  }
}
