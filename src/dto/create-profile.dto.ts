export class CreateProfileDto {
  id?: number; // Optional ID for update
  bio: string;
  skills: string[];
  headline: string;
  experience: { title: string; description: string }[];
  education?: boolean;
  certifications?: boolean;
  hasPhoto?: boolean;
}
