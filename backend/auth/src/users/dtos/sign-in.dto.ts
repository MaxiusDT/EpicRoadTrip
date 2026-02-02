import {
  IsEmail,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields to connect User.
 * @class SignInDto - Data transfer object.
 * @param email
 * @param password
 */
export class SignInDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(20)
  @IsStrongPassword()
  password: string;
}
