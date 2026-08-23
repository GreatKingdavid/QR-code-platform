import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);
    private users: { name: string; email: string }[] = [];

    findAll() {
        this.logger.log('Fetching all users');
        return this.users;
    }

    create (userData: { name: string; email: string }) {
        const newUser = {
            id: Date.now(),
            ...userData,
        };
        this.users.push(newUser);
        this.logger.log(`Created new user: ${JSON.stringify(newUser)}`);
        return newUser;
        }
}
