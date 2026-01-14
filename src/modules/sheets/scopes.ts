import { scopeRegistry } from '../tools/scope-registry.js';

// Define Sheets scopes as constants for reuse and testing
// Reference: https://developers.google.com/sheets/api/guides/authorizing
export const SHEETS_SCOPES = {
  // Full access to spreadsheets (create, read, update, delete)
  FULL: 'https://www.googleapis.com/auth/spreadsheets',

  // Read-only access to spreadsheets
  READONLY: 'https://www.googleapis.com/auth/spreadsheets.readonly',

  // Access to files created by the app (also works for sheets)
  DRIVE_FILE: 'https://www.googleapis.com/auth/drive.file',
} as const;

export type SheetsScope = typeof SHEETS_SCOPES[keyof typeof SHEETS_SCOPES];

/**
 * Register Sheets OAuth scopes at startup.
 */
export function registerSheetsScopes(): void {
  // Register core functionality scopes first
  scopeRegistry.registerScope('sheets', SHEETS_SCOPES.FULL);
  scopeRegistry.registerScope('sheets', SHEETS_SCOPES.READONLY);
  scopeRegistry.registerScope('sheets', SHEETS_SCOPES.DRIVE_FILE);

  // Verify all scopes are registered
  const registeredScopes = scopeRegistry.getAllScopes();
  const requiredScopes = Object.values(SHEETS_SCOPES);

  const missingScopes = requiredScopes.filter(scope => !registeredScopes.includes(scope));
  if (missingScopes.length > 0) {
    throw new Error(`Failed to register Sheets scopes: ${missingScopes.join(', ')}`);
  }
}

export function getSheetsScopes(): string[] {
  return Object.values(SHEETS_SCOPES);
}

export function validateSheetsScopes(scopes: string[]): boolean {
  const validScopes = new Set(getSheetsScopes());
  return scopes.every(scope => validScopes.has(scope));
}
