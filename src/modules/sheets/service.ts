import { google } from 'googleapis';
import { BaseGoogleService } from '../../services/base/BaseGoogleService.js';
import {
  SheetsOperationResult,
  CreateSpreadsheetOptions,
  ReadSheetValuesOptions,
  WriteSheetValuesOptions,
  AppendSheetValuesOptions,
  GetSpreadsheetOptions,
  ClearSheetValuesOptions,
} from './types.js';
import { SHEETS_SCOPES } from './scopes.js';

export class SheetsService extends BaseGoogleService<ReturnType<typeof google.sheets>> {
  private initialized = false;

  constructor() {
    super({
      serviceName: 'Google Sheets',
      version: 'v4'
    });
  }

  /**
   * Initialize the Sheets service and all dependencies
   */
  public async initialize(): Promise<void> {
    try {
      await super.initialize();
      this.initialized = true;
    } catch (error) {
      throw this.handleError(error, 'Failed to initialize Sheets service');
    }
  }

  /**
   * Ensure the Sheets service is initialized
   */
  public async ensureInitialized(): Promise<void> {
    if (!this.initialized) {
      await this.initialize();
    }
  }

  /**
   * Check if the service is initialized
   */
  private checkInitialized(): void {
    if (!this.initialized) {
      throw this.handleError(
        new Error('Sheets service not initialized'),
        'Please ensure the service is initialized before use'
      );
    }
  }

  /**
   * Create a new Google Spreadsheet
   */
  async createSpreadsheet(email: string, options: CreateSpreadsheetOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.FULL]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      // Build sheets array if sheet names provided
      const sheets = options.sheetNames?.map(title => ({
        properties: { title }
      }));

      const response = await client.spreadsheets.create({
        requestBody: {
          properties: {
            title: options.title,
          },
          sheets: sheets || undefined,
        },
      });

      const spreadsheetId = response.data.spreadsheetId;
      const spreadsheetUrl = response.data.spreadsheetUrl;

      return {
        success: true,
        data: response.data,
        spreadsheetId: spreadsheetId || undefined,
        spreadsheetUrl: spreadsheetUrl || undefined,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Get spreadsheet metadata
   */
  async getSpreadsheet(email: string, options: GetSpreadsheetOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.READONLY]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      const response = await client.spreadsheets.get({
        spreadsheetId: options.spreadsheetId,
        includeGridData: options.includeGridData,
        ranges: options.ranges,
      });

      return {
        success: true,
        data: response.data,
        spreadsheetId: options.spreadsheetId,
        spreadsheetUrl: response.data.spreadsheetUrl || undefined,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Read values from a spreadsheet range
   */
  async readValues(email: string, options: ReadSheetValuesOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.READONLY]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      const response = await client.spreadsheets.values.get({
        spreadsheetId: options.spreadsheetId,
        range: options.range,
        majorDimension: options.majorDimension,
        valueRenderOption: options.valueRenderOption,
      });

      return {
        success: true,
        data: response.data.values || [],
        spreadsheetId: options.spreadsheetId,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Write values to a spreadsheet range
   */
  async writeValues(email: string, options: WriteSheetValuesOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.FULL]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      const response = await client.spreadsheets.values.update({
        spreadsheetId: options.spreadsheetId,
        range: options.range,
        valueInputOption: options.valueInputOption || 'USER_ENTERED',
        requestBody: {
          majorDimension: options.majorDimension || 'ROWS',
          values: options.values,
        },
      });

      return {
        success: true,
        data: response.data,
        spreadsheetId: options.spreadsheetId,
        updatedCells: response.data.updatedCells || 0,
        updatedRows: response.data.updatedRows || 0,
        updatedColumns: response.data.updatedColumns || 0,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Append values to a spreadsheet
   */
  async appendValues(email: string, options: AppendSheetValuesOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.FULL]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      const response = await client.spreadsheets.values.append({
        spreadsheetId: options.spreadsheetId,
        range: options.range,
        valueInputOption: options.valueInputOption || 'USER_ENTERED',
        insertDataOption: options.insertDataOption || 'INSERT_ROWS',
        requestBody: {
          values: options.values,
        },
      });

      return {
        success: true,
        data: response.data,
        spreadsheetId: options.spreadsheetId,
        updatedCells: response.data.updates?.updatedCells || 0,
        updatedRows: response.data.updates?.updatedRows || 0,
        updatedColumns: response.data.updates?.updatedColumns || 0,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  /**
   * Clear values from a spreadsheet range
   */
  async clearValues(email: string, options: ClearSheetValuesOptions): Promise<SheetsOperationResult> {
    try {
      await this.ensureInitialized();
      this.checkInitialized();
      await this.validateScopes(email, [SHEETS_SCOPES.FULL]);

      const client = await this.getAuthenticatedClient(
        email,
        (auth) => google.sheets({ version: 'v4', auth })
      );

      const response = await client.spreadsheets.values.clear({
        spreadsheetId: options.spreadsheetId,
        range: options.range,
      });

      return {
        success: true,
        data: response.data,
        spreadsheetId: options.spreadsheetId,
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }
}
