import {Controller, Get, UseGuards} from '@nestjs/common';
import {UsersService} from './users.service';
import {JwtAuthGuard} from "../auth/guards/jwt-auth.guard";

@Controller('api/v1/users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {
    }

    @Get()
    @UseGuards(JwtAuthGuard)
    async getUsers() {
        return this.usersService.getUsers();
    }

}
