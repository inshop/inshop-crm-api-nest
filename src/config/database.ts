import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import type { Settings } from './settings.js';

export function databaseOptions(settings: Settings): TypeOrmModuleOptions {
  const { host, port, username, password, name } = settings.database;
  return {
    type: 'postgres',
    host,
    port,
    username,
    password,
    database: name,
    autoLoadEntities: true,
    synchronize: false,
  };
}
