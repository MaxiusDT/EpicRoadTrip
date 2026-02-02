import { IsEmail, IsNotEmpty } from 'class-validator';

/**
 * Data transfer object (DTO) with expected fields received in the JWT payload.
 * @class PayloadDto - Data transfer object.
 * @param idUser
 * @param firstName
 * @param lastName
 * @param email
 */
export class PayloadDto {
  @IsNotEmpty()
  idUser: number;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  firstName: string;

  @IsNotEmpty()
  lastName: string;
}
