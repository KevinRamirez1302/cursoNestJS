import { Injectable } from '@nestjs/common';

@Injectable()
export class TasksService {
  private tasks = [
    {
      id: 1,
      title: 'Task 1',
      description: 'This is task 1',
    },
    {
      id: 2,
      title: 'Task 2',
      description: 'This is task 2',
    },
  ];

  getAllTasks() {
    return this.tasks;
  }
}
