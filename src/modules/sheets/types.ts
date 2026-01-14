/**
 * Google Sheets API types for MCP operations
 */

export interface SheetsOperationResult {
  success: boolean;
  data?: unknown;
  error?: string;
  spreadsheetId?: string;
  spreadsheetUrl?: string;
  updatedCells?: number;
  updatedRows?: number;
  updatedColumns?: number;
}

export interface CreateSpreadsheetOptions {
  title: string;
  sheetNames?: string[];
}

export interface ReadSheetValuesOptions {
  spreadsheetId: string;
  range: string;
  majorDimension?: 'ROWS' | 'COLUMNS';
  valueRenderOption?: 'FORMATTED_VALUE' | 'UNFORMATTED_VALUE' | 'FORMULA';
}

export interface WriteSheetValuesOptions {
  spreadsheetId: string;
  range: string;
  values: unknown[][];
  valueInputOption?: 'RAW' | 'USER_ENTERED';
  majorDimension?: 'ROWS' | 'COLUMNS';
}

export interface AppendSheetValuesOptions {
  spreadsheetId: string;
  range: string;
  values: unknown[][];
  valueInputOption?: 'RAW' | 'USER_ENTERED';
  insertDataOption?: 'OVERWRITE' | 'INSERT_ROWS';
}

export interface GetSpreadsheetOptions {
  spreadsheetId: string;
  includeGridData?: boolean;
  ranges?: string[];
}

export interface ClearSheetValuesOptions {
  spreadsheetId: string;
  range: string;
}
