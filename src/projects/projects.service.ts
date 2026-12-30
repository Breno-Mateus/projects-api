import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { GitHubRepo } from './interface/github-repo.interface.js';
import { ProjectResponseDto } from './dto/project-response.dto.js';

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);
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

      const selectedRepos = data.filter((repo) => repo.topics?.includes(topic));
      return await Promise.all(selectedRepos.map(async (repo) => {
        let image: string | null = null;
        try {
          const contentUrl = `https://api.github.com/repos/${username}/${repo.name}/contents/src/assets/imgs/banner.png`;
          const content = await firstValueFrom(
            this.httpService.get<{ download_url: string }>(contentUrl, {
              headers: { Accept: 'application/vnd.github+json' },
            }),
          );
          image = content.data.download_url;
        } catch (error) {
          this.logger.warn(`Imagem src/assets/imgs/banner.png não encontrada em ${repo.name}`);
        }
        return {
          name: repo.name,
          link: repo.html_url,
          image,
          description: repo.description ?? 'Sem descrição disponível.',
        };
      }));
    } catch (error) {
      this.logger.error('Erro ao buscar repositórios no GitHub', error);
      throw new HttpException(
        'Erro ao buscar repositórios no GitHub',
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}
