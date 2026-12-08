import { closeDatabase } from '../database.ts';
import { readParitySettings } from '../settings.ts';
import { clearMail } from '../../stubs/mail/inbox.ts';
import { restoreSnapshot } from './postgres.ts';

// Each test file starts from the fixture snapshot and an empty inbox.
beforeAll(async () => {
  const settings = readParitySettings();
  await restoreSnapshot(settings);
  await clearMail(settings);
});

afterAll(async () => {
  await closeDatabase();
});
