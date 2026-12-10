import { Controller, Get } from '@nestjs/common';
import { ProjectsService } from './projects.service';

/**
 * Read-only, unauthenticated listing for the public landing page at `/`.
 * nginx leaves this one path open while `/api/**` is behind Basic Auth, so it
 * must only expose what the public page shows: enabled projects that have a
 * current version, with that version's URL.
 */
@Controller('api/v1/public')
export class PublicController {
  constructor(private readonly projects: ProjectsService) {}

  @Get('projects')
  list() {
    return this.projects.listPublic();
  }
}
