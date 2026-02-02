import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import * as bcrypt from 'bcrypt';
import { Exclude } from "class-transformer";

/**
 * The entity User.
 * @class User - Entity.
 * @param iduser - The identifier, primary key.
 * @param firstName
 * @param lastName
 * @param email
 * @param password
 * @method validatePassword
 */
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  idUser: number;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Exclude()
  @Column()
  password: string;

  /**
   * Compare the password encrypted in the database and the @param one.
   * @param password 
   * @return true|false
   */
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }
}