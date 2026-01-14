import { sheetsService } from '../../services/sheets/index.js';
import { SheetsService } from './service.js';
import { SheetsOperationResult } from './types.js';

// Export types and service
export * from './types.js';
export * from './scopes.js';
export { SheetsService };

// Get singleton instance
let serviceInstance: SheetsService | undefined;

export async function getSheetsService(): Promise<SheetsService> {
  if (!serviceInstance) {
    serviceInstance = sheetsService;
    await serviceInstance.ensureInitialized();
  }
  return serviceInstance;
}

// Initialize module
export async function initializeSheetsModule(): Promise<void> {
  const service = await getSheetsService();
  await service.ensureInitialized();
}

// Helper to handle errors consistently
export function handleSheetsError(error: unknown): SheetsOperationResult {
  return {
    success: false,
    error: error instanceof Error ? error.message : 'Unknown error occurred',
  };
}
