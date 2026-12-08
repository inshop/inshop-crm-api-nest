import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { databaseOptions } from './config/database.js';
import { SETTINGS, type Settings } from './config/settings.js';
import { SettingsModule } from './config/settings.module.js';

@Module({
  imports: [
    SettingsModule,
    TypeOrmModule.forRootAsync({
      inject: [SETTINGS],
      useFactory: (settings: Settings) => databaseOptions(settings),
    }),
  ],
})
export class AppModule {}
