import {IsEmail, IsNotEmpty, IsStrongPassword, MaxLength, MinLength} from "class-validator";

export class RegisterRequestDto {
    @IsNotEmpty({message: 'Email is required'})
    @IsEmail({}, {message: 'Email must be a valid email address'})
    email: string;

    @IsNotEmpty({message: 'Password is required'})
    @IsStrongPassword({}, {message: 'Password must be a strong password'})
    @MinLength(8, {message: 'Password must be at least 8 characters'})
    @MaxLength(16, {message: 'Password must be more than 16 characters'})
    password: string;

    @IsNotEmpty({message: 'Confirm password is required'})
    @IsStrongPassword({}, {message: 'Confirm password must be a strong password'})
    @MinLength(8, {message: 'Confirm password must be at least 8 characters'})
    @MaxLength(16, {message: 'Confirm password must be more than 16 characters'})
    confirmPassword: string;
}