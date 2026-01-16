import {IsEmail, IsNotEmpty} from "class-validator";

export class LoginRequestDto {
    @IsNotEmpty({message: 'Email is required'})
    @IsEmail({}, {message: 'Email must be a valid email address'})
    email: string;

    @IsNotEmpty({message: 'Password is required'})
    password: string;
}