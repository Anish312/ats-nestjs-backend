// contact-info.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class ContactInfoService {
  checkContactInfo(text: string) {
    // Regex patterns for contact info
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?){1,2}\d{4}/g;
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const linkedinRegex = /(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9-_.]+/g;

    const available: string[] = [];
    const missing: string[] = [];
    const found: { phone?: string; email?: string; linkedin?: string } = {};

    // Find first valid phone
    const phoneMatch = text.match(phoneRegex);
    if (phoneMatch) {
      available.push('Phone Number');
      found.phone = phoneMatch[0].trim();
    } else missing.push('Phone Number');

    // Find first valid email
    const emailMatch = text.match(emailRegex);
    if (emailMatch) {
      available.push('Email');
      found.email = emailMatch[0].trim();
    } else missing.push('Email');

    const linkedinMatch = text.match(linkedinRegex);
    if (linkedinMatch) {
    available.push('LinkedIn');
    // Prepend 'https://' if missing to make a valid URL
    found.linkedin = linkedinMatch[0].startsWith('http')
        ? linkedinMatch[0].trim()
        : 'https://' + linkedinMatch[0].trim();
    } else missing.push('LinkedIn');
    
    // Calculate score
    const total = available.length + missing.length;
    const score = total > 0 ? Math.round((available.length / total) * 100) : 0;

    return {
      available,
      missing,
      found,
      score,
      totalMissing: missing.length,
    };
  }
}
