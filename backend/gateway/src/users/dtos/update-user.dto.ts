import { IsEmail, IsStrongPassword } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Data transfer object (DTO) with expected fields to update a User.
 * @class UpdateUserDto - Data transfer object.
 * @param firstName
 * @param lastName
 * @param email
 * @param password
 */
export class UpdateUserDto {
  @ApiProperty({
    example: 'Olivier',
  })
  firstName: string;

  @ApiProperty({
    example: 'Fambol',
  })
  lastName: string;

  @IsEmail()
  @ApiProperty({
    example: 'olivier.fambol@gmail.com',
  })
  email: string;

  @IsStrongPassword()
  @ApiProperty({
    example: '******',
  })
  password: string;
}
