import {
  IsEmail,
  IsOptional,
  IsPhoneNumber,
  IsString,
  MinLength,
} from 'class-validator';

export class AuthDto {
  @IsEmail()
  email: string;

  @MinLength(6, {
    message: 'Пароль має бути від 6 символів',
  })
  @IsString()
  password: string;

  @IsOptional()
  @IsPhoneNumber('UA', {
    message: 'Некоректний номер телефону',
  })
  phone: string;
}
