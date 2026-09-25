import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { IoAdapter } from '@nestjs/websockets';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });
  
  // WebSocket adapter for Socket.io
  app.useWebSocketsAdapter(new IoAdapter(app));

  await app.listen(3001);
  console.log('🍔 Eleven Burger API running on http://localhost:3001');
}
bootstrap();