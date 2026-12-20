import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller.js';
import { ProjectsService } from './projects.service.js';
import { HttpModule } from '@nestjs/axios';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService],
  imports: [HttpModule]
})
export class ProjectsModule {}
