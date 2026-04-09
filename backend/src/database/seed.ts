import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { UsersService } from '../users/users.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  await usersService.createSeedUser({
    name: 'Kenia',
    email: 'kenia@test.com',
    password: '12345678',
  });

  console.log('Seed ejecutado correctamente');
  await app.close();
}

bootstrap();