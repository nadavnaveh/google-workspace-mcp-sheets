import { McpError, ErrorCode } from '@modelcontextprotocol/sdk/types.js';
import { getAccountManager } from '../modules/accounts/index.js';
import { getSheetsService } from '../modules/sheets/index.js';
import {
  CreateSpreadsheetOptions,
  ReadSheetValuesOptions,
  WriteSheetValuesOptions,
  AppendSheetValuesOptions,
  GetSpreadsheetOptions,
  ClearSheetValuesOptions,
} from '../modules/sheets/types.js';
import { McpToolResponse } from './types.js';

interface SheetsCreateArgs {
  email: string;
  title: string;
  sheetNames?: string[];
}

interface SheetsGetArgs {
  email: string;
  spreadsheetId: string;
  includeGridData?: boolean;
  ranges?: string[];
}

interface SheetsReadArgs {
  email: string;
  spreadsheetId: string;
  range: string;
  majorDimension?: 'ROWS' | 'COLUMNS';
  valueRenderOption?: 'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA';
}

interface SheetsWriteArgs {
  email: string;
  spreadsheetId: string;
  range: string;
  values: unknown[][];
  valueInputOption?: 'RAW' | 'USER_ENTERED';
  majorDimension?: 'ROWS' | 'COLUMNS';
}

interface SheetsAppendArgs {
  email: string;
  spreadsheetId: string;
  range: string;
  values: unknown[][];
  valueInputOption?: 'RAW' | 'USER_ENTERED';
  insertDataOption?: 'OVERWRITE' | 'INSERT_ROWS';
}

interface SheetsClearArgs {
  email: string;
  spreadsheetId: string;
  range: string;
}

/**
 * Create a new Google Spreadsheet
 */
export async function handleCreateSpreadsheet(args: SheetsCreateArgs): Promise<McpToolResponse> {
  if (!args.title) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet title is required');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.createSpreadsheet(args.email, {
      title: args.title,
      sheetNames: args.sheetNames,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}

/**
 * Get spreadsheet metadata
 */
export async function handleGetSpreadsheet(args: SheetsGetArgs): Promise<McpToolResponse> {
  if (!args.spreadsheetId) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet ID is required');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.getSpreadsheet(args.email, {
      spreadsheetId: args.spreadsheetId,
      includeGridData: args.includeGridData,
      ranges: args.ranges,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}

/**
 * Read values from a spreadsheet range
 */
export async function handleReadSheetValues(args: SheetsReadArgs): Promise<McpToolResponse> {
  if (!args.spreadsheetId) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet ID is required');
  }
  if (!args.range) {
    throw new McpError(ErrorCode.InvalidParams, 'Range is required (e.g., "Sheet1!A1:D10")');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.readValues(args.email, {
      spreadsheetId: args.spreadsheetId,
      range: args.range,
      majorDimension: args.majorDimension,
      valueRenderOption: args.valueRenderOption,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}

/**
 * Write values to a spreadsheet range
 */
export async function handleWriteSheetValues(args: SheetsWriteArgs): Promise<McpToolResponse> {
  if (!args.spreadsheetId) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet ID is required');
  }
  if (!args.range) {
    throw new McpError(ErrorCode.InvalidParams, 'Range is required (e.g., "Sheet1!A1:D10")');
  }
  if (!args.values || !Array.isArray(args.values)) {
    throw new McpError(ErrorCode.InvalidParams, 'Values must be a 2D array');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.writeValues(args.email, {
      spreadsheetId: args.spreadsheetId,
      range: args.range,
      values: args.values,
      valueInputOption: args.valueInputOption,
      majorDimension: args.majorDimension,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}

/**
 * Append values to a spreadsheet
 */
export async function handleAppendSheetValues(args: SheetsAppendArgs): Promise<McpToolResponse> {
  if (!args.spreadsheetId) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet ID is required');
  }
  if (!args.range) {
    throw new McpError(ErrorCode.InvalidParams, 'Range is required (e.g., "Sheet1!A1")');
  }
  if (!args.values || !Array.isArray(args.values)) {
    throw new McpError(ErrorCode.InvalidParams, 'Values must be a 2D array');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.appendValues(args.email, {
      spreadsheetId: args.spreadsheetId,
      range: args.range,
      values: args.values,
      valueInputOption: args.valueInputOption,
      insertDataOption: args.insertDataOption,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}

/**
 * Clear values from a spreadsheet range
 */
export async function handleClearSheetValues(args: SheetsClearArgs): Promise<McpToolResponse> {
  if (!args.spreadsheetId) {
    throw new McpError(ErrorCode.InvalidParams, 'Spreadsheet ID is required');
  }
  if (!args.range) {
    throw new McpError(ErrorCode.InvalidParams, 'Range is required (e.g., "Sheet1!A1:D10")');
  }

  const accountManager = getAccountManager();

  return await accountManager.withTokenRenewal(args.email, async () => {
    const sheetsService = await getSheetsService();
    const result = await sheetsService.clearValues(args.email, {
      spreadsheetId: args.spreadsheetId,
      range: args.range,
    });
    return {
      content: [{
        type: 'text',
        text: JSON.stringify(result, null, 2)
      }]
    };
  });
}
