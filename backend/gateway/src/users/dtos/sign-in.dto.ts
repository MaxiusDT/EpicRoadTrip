import { ApiProperty } from '@nestjs/swagger';

/**
 * Data transfer object (DTO) with expected fields to connect User.
 * @class SignInDto - Data transfer object.
 * @param email
 * @param password
 */
export class SignInDto {
  @ApiProperty({
    example: 'olivier.fambol@gmail.com',
    required: true,
  })
  email: string;

  @ApiProperty({
    example: 'passwd',
    required: true,
  })
  password: string;
}
