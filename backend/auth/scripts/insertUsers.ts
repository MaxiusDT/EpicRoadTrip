import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { faker } from '@faker-js/faker';
import { User } from '../src/users/entities/user.entity';

const dataSource = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5435,
    username: 'test',
    password: 'test',
    database: 'auth_test',
    entities: [User],
    synchronize: true,
});

async function insertUsers(): Promise<void> {
    try {
        await dataSource.initialize();

        const userRepository = dataSource.getRepository(User);

        const usersToInsert = 1000;

        for (let i = 0; i < usersToInsert; i++) {
            const firstName = faker.person.firstName();
            const lastName = faker.person.lastName();
            const email = `user${i}_${faker.internet.email()}`;
            const password = await bcrypt.hash('password', 10);

            const user = userRepository.create({
                firstName,
                lastName,
                email,
                password,
            });

            try {
                await userRepository.save(user);
            } catch (error) {
                console.error(`Error inserting user ${i}:`, error);
                continue;
            }
        }
        console.log(`${usersToInsert} users inserted.`);
    } catch (error) {
        console.error('Error initializing data source:', error);
    } finally {
        await dataSource.destroy();
    }
}

insertUsers();
