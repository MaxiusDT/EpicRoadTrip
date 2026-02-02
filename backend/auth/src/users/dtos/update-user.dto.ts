import { IsEmail, IsString, IsStrongPassword } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields to update a User.
 * @class UpdateUserDto - Data transfer object.
 * @param firstName
 * @param lastName
 * @param email
 * @param password
 */
export class UpdateUserDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsStrongPassword()
  password: string;
}
