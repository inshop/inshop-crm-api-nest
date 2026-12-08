import { readParitySettings } from './settings.ts';
import type { ParitySettings } from './settings.ts';

export function targetBaseUrl(settings: ParitySettings): string {
  return settings.target === 'legacy'
    ? `http://127.0.0.1:${String(settings.legacyPort)}`
    : settings.newUrl;
}

export function adminBaseUrl(settings: ParitySettings): string {
  return settings.adminTarget === 'legacy'
    ? `http://127.0.0.1:${String(settings.adminPort)}`
    : settings.newAdminUrl;
}

export function targetDatabase(settings: ParitySettings): string {
  return settings.target === 'legacy'
    ? settings.legacyDatabase
    : settings.newDatabase;
}

export function request(path: string, init?: RequestInit): Promise<Response> {
  return fetch(`${targetBaseUrl(readParitySettings())}${path}`, init);
}
