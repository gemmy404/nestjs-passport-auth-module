import {BadRequestException, Injectable, UnauthorizedException} from '@nestjs/common';
import {UsersService} from "../users/users.service";
import {compare, hash} from "bcryptjs"
import {ConfigService} from "@nestjs/config";
import {JwtService} from "@nestjs/jwt";
import {CurrentUserDto} from "./dto/current-user.dto";
import type {Response} from "express";
import {RegisterRequestDto} from "./dto/register-request.dto";
import {LoginRequestDto} from "./dto/login-request.dto";

@Injectable()
export class AuthService {

    constructor(
        private readonly usersService: UsersService,
        private readonly configService: ConfigService,
        private readonly jwtService: JwtService,
    ) {
    }

    async register(registerRequestDto: RegisterRequestDto) {
        const user = await this.usersService.getUser({email: registerRequestDto.email});
        if (user) {
            throw new BadRequestException('This email is not available. Please try another one');
        }

        if (registerRequestDto.password !== registerRequestDto.confirmPassword) {
            throw new BadRequestException('Passwords do not match');
        }

        registerRequestDto.password = await hash(registerRequestDto.password, 10);

        const createdUser = await this.usersService
            .createUser(registerRequestDto);

        return createdUser;
    }

    async login(loginRequestDto: LoginRequestDto, response: Response) {
        const currentUserDto: CurrentUserDto = await this.validateUser(loginRequestDto);
        return await this.issueTokens(currentUserDto, response);
    }

    async logout(currentUserDto: CurrentUserDto, response: Response) {
        const savedUser = await this.usersService.getUser({_id: currentUserDto._id});
        if (!savedUser) {
            throw new UnauthorizedException('User does not exist');
        }

        await this.usersService.updateUser({_id: currentUserDto._id}, {
            $set: {
                refreshToken: null
            }
        });

        const cookieOptions = {
            httpOnly: true,
            secure: this.configService.getOrThrow('NODE_ENV') === 'production',
        };

        response.clearCookie('Authentication', cookieOptions);
        response.clearCookie('Refresh', cookieOptions);

        return {message: 'Logged out successfully'};
    }

    async issueTokens(currentUserDto: CurrentUserDto, response: Response) {
        const expiresAccessToken = new Date();
        expiresAccessToken.setTime(
            expiresAccessToken.getTime() +
            Number(this.configService.getOrThrow('JWT_ACCESS_TOKEN_EXPIRATION_MS'))
        );

        const tokenPayload = {
            _id: currentUserDto._id.toString(),
            email: currentUserDto.email,
        };

        const accessToken: string = this.jwtService.sign(tokenPayload);

        const expiresRefreshToken = new Date();
        expiresRefreshToken.setTime(
            expiresRefreshToken.getTime() +
            Number(this.configService.getOrThrow('JWT_REFRESH_TOKEN_EXPIRATION_MS'))
        );

        const refreshToken: string = this.jwtService.sign(tokenPayload, {
            secret: this.configService.getOrThrow('JWT_REFRESH_TOKEN_SECRET'),
            expiresIn: `${this.configService.getOrThrow('JWT_REFRESH_TOKEN_EXPIRATION_MS')}ms`
        });

        await this.usersService.updateUser({_id: currentUserDto._id}, {
            $set: {
                refreshToken: await hash(refreshToken, 10)
            }
        });

        response.cookie('Authentication', accessToken, {
            httpOnly: true,
            secure: this.configService.getOrThrow('NODE_ENV') === 'production',
            expires: expiresAccessToken,
        });

        response.cookie('Refresh', refreshToken, {
            httpOnly: true,
            secure: this.configService.getOrThrow('NODE_ENV') === 'production',
            expires: expiresRefreshToken,
        });

        return {
            expiresAccessToken,
            email: currentUserDto.email,
        };
    }

    async validateUser(loginRequestDto: LoginRequestDto) {
        const {email, password} = loginRequestDto;

        const savedUser = await this.usersService.getUser({email});
        if (!savedUser || !(await compare(password, savedUser.password))) {
            throw new UnauthorizedException(`Incorrect email or password`);
        }

        // Check user activation status if exist

        const currentUserDto: CurrentUserDto = new CurrentUserDto();
        currentUserDto._id = savedUser._id.toString();
        currentUserDto.email = savedUser.email;

        return currentUserDto;
    }

    async verifyUserRefreshToken(refreshToken: string, userId: string) {
        const savedUser = await this.usersService.getUser({_id: userId});
        if (!savedUser) {
            throw new UnauthorizedException('User not found');
        }

        if (!savedUser.refreshToken) {
            throw new UnauthorizedException('Refresh token revoked');
        }

        const isRefreshTokenMatch = await compare(refreshToken, savedUser.refreshToken);
        if (!isRefreshTokenMatch) {
            throw new UnauthorizedException('Refresh token is not valid');
        }

        const currentUserDto: CurrentUserDto = new CurrentUserDto();
        currentUserDto._id = savedUser._id.toString();
        currentUserDto.email = savedUser.email;

        return currentUserDto;
    }

}
