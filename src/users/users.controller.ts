import { Controller, Get, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { UsersService } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

 @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createUserDto: { name: string; email: string }) {
      return this.usersService.create(createUserDto);
    }
}
