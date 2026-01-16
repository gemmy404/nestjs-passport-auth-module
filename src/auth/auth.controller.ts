import {Body, Controller, HttpCode, HttpStatus, Post, Res, UseGuards} from '@nestjs/common';
import {AuthService} from './auth.service';
import {CurrentUser} from "./current-user.decorator";
import type {Response} from "express";
import {JwtRefreshAuthGuard} from "./guards/jwt-refresh-auth.guard";
import {RegisterRequestDto} from "./dto/register-request.dto";
import {LoginRequestDto} from "./dto/login-request.dto";
import {CurrentUserDto} from "./dto/current-user.dto";
import {JwtAuthGuard} from "./guards/jwt-auth.guard";

@Controller('api/v1/auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {
    }

    @Post('register')
    register(@Body() registerRequestDto: RegisterRequestDto) {
        return this.authService.register(registerRequestDto);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    login(
        @Body() loginRequestDto: LoginRequestDto,
        @Res({passthrough: true}) response: Response
    ) {
        return this.authService.login(loginRequestDto, response);
    }

    @Post('refresh')
    @UseGuards(JwtRefreshAuthGuard)
    @HttpCode(HttpStatus.OK)
    refreshToken(
        @CurrentUser() currentUserDto: CurrentUserDto,
        @Res({passthrough: true}) response: Response
    ) {
        return this.authService.issueTokens(currentUserDto, response);
    }

    @Post('logout')
    @UseGuards(JwtAuthGuard)
    @HttpCode(HttpStatus.OK)
    logout(
        @CurrentUser() currentUserDto: CurrentUserDto,
        @Res({passthrough: true}) response: Response
    ) {
        return this.authService.logout(currentUserDto, response);
    }

}
