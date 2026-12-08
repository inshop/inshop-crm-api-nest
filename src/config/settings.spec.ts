import { Test } from '@nestjs/testing';
import { readSettings, SETTINGS, type Settings } from './settings.js';
import { SettingsModule } from './settings.module.js';

describe('readSettings', () => {
  it('uses the defaults for an empty environment', () => {
    expect(readSettings({})).toEqual({
      port: 3000,
      database: {
        host: 'localhost',
        port: 5432,
        username: 'postgres',
        password: '',
        name: 'inshop_crm',
      },
    });
  });

  it('reads every value from a filled environment', () => {
    const env = {
      PORT: '8080',
      DATABASE_HOST: 'db.internal',
      DATABASE_PORT: '6543',
      DATABASE_USER: 'crm',
      DATABASE_PASSWORD: 'secret',
      DATABASE_NAME: 'crm_main',
    };
    expect(readSettings(env)).toEqual({
      port: 8080,
      database: {
        host: 'db.internal',
        port: 6543,
        username: 'crm',
        password: 'secret',
        name: 'crm_main',
      },
    });
  });

  it.each(['abc', '0', '65536', '1.5'])(
    'rejects PORT=%s and names the variable',
    (value) => {
      expect(() => readSettings({ PORT: value })).toThrow(/PORT/);
    },
  );

  it('rejects an invalid DATABASE_PORT and names the variable', () => {
    expect(() => readSettings({ DATABASE_PORT: 'x' })).toThrow(/DATABASE_PORT/);
  });
});

describe('SettingsModule', () => {
  it('provides the settings read from the process environment', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [SettingsModule],
    }).compile();
    expect(moduleRef.get<Settings>(SETTINGS)).toEqual(
      readSettings(process.env),
    );
  });
});
