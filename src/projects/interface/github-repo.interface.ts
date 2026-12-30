export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  owner: { login: string };
  homepage: string | null;
  topics: string[];
  language: string | null;
  stargazers_count: number;
  updated_at: string;
}
