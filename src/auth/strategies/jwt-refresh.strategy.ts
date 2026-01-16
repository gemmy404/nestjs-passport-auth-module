import {PassportStrategy} from "@nestjs/passport";
import {Injectable} from "@nestjs/common";
import {ExtractJwt, Strategy} from "passport-jwt";
import {ConfigService} from "@nestjs/config";
import {Request} from "express";
import {CurrentUserDto} from "../dto/current-user.dto";
import {AuthService} from "../auth.service";

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {

    constructor(configService: ConfigService, private readonly authService: AuthService) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([
                (request: Request) => request.cookies?.Refresh,
            ]),
            secretOrKey: configService.getOrThrow('JWT_REFRESH_TOKEN_SECRET'),
            passReqToCallback: true
        });
    }

    async validate(request: Request, payload: CurrentUserDto) {
        const refreshToken: string = request.cookies.Refresh as string;
        return this.authService.verifyUserRefreshToken(refreshToken, payload._id);
    }

}