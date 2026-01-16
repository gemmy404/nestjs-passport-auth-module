import {PassportStrategy} from "@nestjs/passport";
import {Injectable, UnauthorizedException} from "@nestjs/common";
import {ExtractJwt, Strategy} from "passport-jwt";
import {ConfigService} from "@nestjs/config";
import {Request} from "express";
import {CurrentUserDto} from "../dto/current-user.dto";
import {UsersService} from "../../users/users.service";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor(configService: ConfigService, private readonly usersService: UsersService) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => request.cookies?.Authentication,
            ]),
            secretOrKey: configService.getOrThrow('JWT_ACCESS_TOKEN_SECRET')
        });
    }

    async validate(payload: CurrentUserDto) {
        const user = await this.usersService.getUser({_id: payload._id});
        if (!user) {
            throw new UnauthorizedException('User not found');
        }
        return payload;
    }

}