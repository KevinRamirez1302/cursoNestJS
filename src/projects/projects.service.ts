import { Injectable } from '@nestjs/common';

@Injectable()
export class ProjectsService {
  private projects = [
    {
      id: 1,
      name: 'Project 1',
      description: 'Description of project 1',
    },
    {
      id: 2,
      name: 'Project 2',
      description: 'Description of project 2',
    },
  ];

  getProjects() {
    return this.projects;
  }

  updateProject() {
    return 'Project updated';
  }
  deleteProject() {
    return 'delete Project';
  }
}
