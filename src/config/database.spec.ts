import { databaseOptions } from './database.js';
import { readSettings } from './settings.js';

describe('databaseOptions', () => {
  it('builds postgres options from the settings', () => {
    const settings = readSettings({
      DATABASE_HOST: 'db.internal',
      DATABASE_PORT: '6543',
      DATABASE_USER: 'crm',
      DATABASE_PASSWORD: 'secret',
      DATABASE_NAME: 'crm_main',
    });
    expect(databaseOptions(settings)).toEqual({
      type: 'postgres',
      host: 'db.internal',
      port: 6543,
      username: 'crm',
      password: 'secret',
      database: 'crm_main',
      autoLoadEntities: true,
      synchronize: false,
    });
  });
});
