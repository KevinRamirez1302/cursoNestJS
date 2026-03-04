import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private userServices: UsersService) {}

  @Get('/getUsers')
  getAllUsers() {
    return this.userServices.getAllUsers();
  }
}
