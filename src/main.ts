import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // ✅ Enable CORS
  app.enableCors({
    origin: 'https://ats-frontend-gules.vercel.app/', // React app
  });
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
