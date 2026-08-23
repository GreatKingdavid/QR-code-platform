import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  controllers: [UsersController],
  providers: [UsersService], // NestJS will create an instance of UsersService and inject it into UsersController
  exports: [UsersService], // Export UsersService so it can be used in other modules if needed
})
export class UsersModule {}
