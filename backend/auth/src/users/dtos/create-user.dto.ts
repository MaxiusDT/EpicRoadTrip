import {
  IsEmail,
  IsNotEmpty,
  IsStrongPassword,
  MaxLength,
  MinLength,
} from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields for creating a User.
 * @class CreateUserDto - Data transfer object.
 * @param firstName
 * @param lastName
 * @param email
 * @param password
 */
export class CreateUserDto {
  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(20)
  @IsStrongPassword()
  password: string;
}
