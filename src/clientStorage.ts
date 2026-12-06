import { createEcoBrowserPreferences } from '@eco/browser-preferences';

const preferences = createEcoBrowserPreferences('noa-world');

export const NOA_STORAGE_KEYS = preferences.storageKeys;
export const readSessionPreference = preferences.readSessionPreference;
export const writeSessionPreference = preferences.writeSessionPreference;
export const setNoaCookie = preferences.setCookie;
export const readNoaCookie = preferences.readCookie;
export const readNoaIntegerCookie = preferences.readIntegerCookie;
