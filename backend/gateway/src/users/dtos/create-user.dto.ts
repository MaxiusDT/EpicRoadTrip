import { IsEmail, IsNotEmpty, IsStrongPassword } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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
  @ApiProperty({
    example: 'Olivier',
    required: true,
  })
  firstName: string;

  @IsNotEmpty()
  @ApiProperty({
    example: 'FAMBOL',
    required: true,
  })
  lastName: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({
    example: 'olivier.fambol@gmail.com',
    required: true,
  })
  email: string;

  @IsNotEmpty()
  @IsStrongPassword()
  @ApiProperty({
    example: 'testPwd123!',
  })
  password: string;
}
