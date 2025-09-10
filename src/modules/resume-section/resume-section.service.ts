import { Injectable } from '@nestjs/common';

@Injectable()
export class ResumeSectionService {
  // ✅ Each section has synonyms / variations
  private readonly sectionSynonyms: Record<string, string[]> = {
    skills: ['skills', 'my skills', 'technical skills', 'key skills'],
    education: ['education', 'academics', 'academic background', 'studies'],
    experience: [
      'experience',
      'work experience',
      'professional experience',
      'employment history',
      'career history',
      'work history',
    ],
    projects: ['projects', 'personal projects', 'academic projects'],
    certifications: ['certifications', 'licenses', 'accreditations'],
    summary: ['summary', 'professional summary', 'career summary'],
    // profile: ['profile', 'about me', 'personal profile', 'career profile'],
  };

  /**
   * Check which sections (or their synonyms) exist in the given resume text
   */
  checkSections(resumeText: string): Record<string, boolean> {
    if (!resumeText) return {};

    const lowerText = resumeText.toLowerCase();
    const result: Record<string, boolean> = {};

    for (const [section, synonyms] of Object.entries(this.sectionSynonyms)) {
      // ✅ Match if any synonym exists in the text
      result[section] = synonyms.some((syn) =>
        lowerText.includes(syn.toLowerCase()),
      );
    }

    return result;
  }

  /**
   * Returns only the sections not found
   */
  getMissingSections(resumeText: string): string[] {
    const found = this.checkSections(resumeText);
    return Object.keys(found).filter((key) => !found[key]);
  }

  /**
   * Returns only available sections
   */
  getAvailableSections(resumeText: string): string[] {
    const found = this.checkSections(resumeText);
    return Object.keys(found).filter((key) => found[key]);
  }

  /**
   * ✅ Calculate a section completeness score
   */
  getScore(resumeText: string): number {
    const totalSections = Object.keys(this.sectionSynonyms).length;
    const availableSections = this.getAvailableSections(resumeText).length;

    if (totalSections === 0) return 0;

    return Math.round((availableSections / totalSections) * 100);
  }

  /**
   * ✅ Return a full analysis result
   */
  analyzeResume(resumeText: string) {
    return {
      sections: this.checkSections(resumeText),
      available: this.getAvailableSections(resumeText),
      missing: this.getMissingSections(resumeText),
      score: this.getScore(resumeText),
    };
  }
}
