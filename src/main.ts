import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);

  app.useGlobalPipes(
   new ValidationPipe({
     whitelist: true,
     forbidNonWhitelisted: true,
     transform: true,
   }),
  );
  /* Global validation pipe configuration
  esta parte sirve para para validar los datos de entrada en las rutas, asegurando que solo se acepten los campos definidos en los DTOs (Data Transfer Objects) y transformando los tipos de datos según sea necesario.
  es necesario si se usa class validator para validar los DTOs, ya que esta configuración asegura que las validaciones se apliquen correctamente a los datos de entrada.
  */

}
bootstrap();

