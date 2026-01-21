import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeOrmConfigService } from './db';
import { LoggerModule } from '@app/logger';
import { JournalTypesModule } from './features/journal_types/journal_types.module';
import { JournalEntriesModule } from './features/journal_entries/journal_entries.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV}`,
      isGlobal: true,
    }),
    ServeStaticModule.forRoot({
      rootPath: join(process.cwd(), 'static'),
      // serveRoot: '/static',
    }),
    TypeOrmModule.forRootAsync(TypeOrmConfigService()),
    LoggerModule,
    JournalTypesModule,
    JournalEntriesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
