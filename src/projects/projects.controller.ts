import { Controller, Get } from '@nestjs/common';
import { ProjectsService } from './projects.service.js';
import { ProjectResponseDto } from './dto/project-response.dto.js';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll(): Promise<ProjectResponseDto[]> {
    return this.projectsService.findAll();
  }
}