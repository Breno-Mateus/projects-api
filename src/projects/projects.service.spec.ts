import { describe, expect, it, vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { ProjectsService } from './projects.service.js';

describe('ProjectsService', () => {
  it('retorna somente repositórios com o tópico e os campos do portfolio', async () => {
    const get = vi.fn()
      .mockReturnValueOnce(of({ data: [
        { name: 'site', description: 'Meu site', html_url: 'https://github.com/me/site', topics: ['portfolio'] },
        { name: 'lib', description: null, html_url: 'https://github.com/me/lib', topics: ['library'] },
      ] }))
      .mockReturnValueOnce(of({ data: { download_url: 'https://raw.githubusercontent.com/me/site/main/src/assets/imgs/banner.png' } }));
    const service = new ProjectsService(
      { get } as never,
      { get: (key: string, fallback?: string) => key === 'GITHUB_USERNAME' ? 'me' : fallback } as never,
    );

    await expect(service.findAll()).resolves.toEqual([{
      name: 'site', link: 'https://github.com/me/site',
      image: 'https://raw.githubusercontent.com/me/site/main/src/assets/imgs/banner.png', description: 'Meu site',
    }]);
  });

  it('mantém o projeto com imagem nula quando o arquivo não existe', async () => {
    const get = vi.fn()
      .mockReturnValueOnce(of({ data: [
        { name: 'site', description: null, html_url: 'https://github.com/me/site', topics: ['portfolio'] },
      ] }))
      .mockReturnValueOnce(throwError(() => new Error('Not Found')));
    const service = new ProjectsService(
      { get } as never,
      { get: (key: string, fallback?: string) => key === 'GITHUB_USERNAME' ? 'me' : fallback } as never,
    );

    await expect(service.findAll()).resolves.toEqual([{
      name: 'site', link: 'https://github.com/me/site', image: null,
      description: 'Sem descrição disponível.',
    }]);
  });
});
