export class ProjectResponseDto {
  id: number;
  name: string;
  description: string;
  repoUrl: string;
  liveUrl: string | null;
  topics: string[];
  language: string | null;
  stars: number;
  updatedAt: string;
}