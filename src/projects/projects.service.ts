import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { GitHubRepo } from './interface/github-repo.interface.js';
import { ProjectResponseDto } from './dto/project-response.dto.js';

@Injectable()
export class ProjectsService {
  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  async findAll(): Promise<ProjectResponseDto[]> {
    const username = this.configService.get<string>('GITHUB_USERNAME');
    const topic = this.configService.get<string>('PORTFOLIO_TOPIC', 'portfolio');

    if (!username) {
      throw new HttpException(
        'GITHUB_USERNAME não configurado no .env',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }

    const url = `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`;

    try {
      const { data } = await firstValueFrom(
        this.httpService.get<GitHubRepo[]>(url, {
          headers: {
            Accept: 'application/vnd.github+json',
          },
        }),
      );

      return data
        .filter((repo) => repo.topics && repo.topics.includes(topic))
        .map((repo) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description ?? 'Sem descrição disponível.',
          repoUrl: repo.html_url,
          liveUrl: repo.homepage || null,
          topics: repo.topics,
          language: repo.language,
          stars: repo.stargazers_count,
          updatedAt: repo.updated_at,
        }));
    } catch (error) {
      throw new HttpException(
        'Erro ao buscar repositórios no GitHub',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}