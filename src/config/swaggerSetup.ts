import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export const swaggerSetup = (app: INestApplication) => {
  const config = new DocumentBuilder()
    .setTitle('Dynamic tables concept')
    .setDescription('The REST API for management tables structure and their content')
    .setVersion('1.0')
    .addTag('DYNAMIC_TABLES')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  if (process.env.DOCUMENTATION === 'enable') SwaggerModule.setup('api/docs', app, document);
};
